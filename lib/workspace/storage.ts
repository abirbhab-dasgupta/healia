import "server-only";
import { v2 as cloudinary } from "cloudinary";
import { limit, required, WorkspaceError } from "./problem";

export const maxBytes = () => limit("MAX_UPLOAD_SIZE_MB", 10, 25) * 1024 * 1024;
export function validateUpload(name: string, mime: string, size: number) {
  const allowed: Record<string, RegExp> = {
    "application/pdf": /\.pdf$/i,
    "image/jpeg": /\.jpe?g$/i,
    "image/png": /\.png$/i,
  };
  if (!allowed[mime]?.test(name))
    throw new WorkspaceError(
      "Choose a PDF, JPG or PNG with a matching file extension.",
    );
  if (size < 1 || size > maxBytes())
    throw new WorkspaceError(
      "Choose a file up to " + maxBytes() / 1048576 + " MB.",
    );
}
export function validateBytes(bytes: Buffer, mime: string) {
  const signature =
    mime === "application/pdf"
      ? Buffer.from("%PDF-")
      : mime === "image/png"
        ? Buffer.from([137, 80, 78, 71, 13, 10, 26, 10])
        : Buffer.from([255, 216, 255]);
  if (!bytes.subarray(0, signature.length).equals(signature))
    throw new WorkspaceError(
      "The file contents do not match the selected file type.",
    );
}

export function settings() {
  return {cloud_name:required("CLOUDINARY_CLOUD_NAME"),api_key:required("CLOUDINARY_API_KEY"),api_secret:required("CLOUDINARY_API_SECRET"),secure:true};
}
function asset(id:string,mime:string) {
  const extension = mime === "application/pdf" ? "pdf" : mime === "image/png" ? "png" : "jpg";
  return "healia/documents/"+id+"."+extension;
}
export function previewURL(id:string,mime:string) {
  return cloudinary.utils.private_download_url(asset(id,mime),"",{
    ...settings(),resource_type:"raw",type:"authenticated",attachment:false,
    expires_at:Math.floor(Date.now()/1000)+120
  });
}
export async function readFile(id:string,size:number,mime:string) {
  const response=await fetch(previewURL(id,mime),{cache:"no-store",signal:AbortSignal.timeout(30000)});
  if(!response.ok || !response.body) throw new WorkspaceError("Cloudinary could not read the original file. Check the upload and private download settings.",502);
  const reader=response.body.getReader(),chunks:Uint8Array[]=[];
  let length=0;
  try {
    while(true) {
      const {done,value}=await reader.read();
      if(done) break;
      length+=value.length;
      if(length>size || length>maxBytes()){await reader.cancel();throw new WorkspaceError("The stored file exceeds its declared size.");}
      chunks.push(value);
    }
  } finally {reader.releaseLock();}
  if(length!==size)throw new WorkspaceError("The stored file size does not match the upload.");
  return Buffer.concat(chunks);
}
export async function storeOriginal(id:string,bytes:Buffer,mime:string) {
  const options={...settings(),resource_type:"raw" as const,type:"authenticated",public_id:asset(id,mime),overwrite:false};
  await new Promise<void>((resolve,reject)=>{
    const stream=cloudinary.uploader.upload_stream(options,(error,result)=>{
      if(error || !result || result.public_id!==options.public_id) reject(new WorkspaceError("Cloudinary could not store the document. Check the project credentials and retry.",502));
      else resolve();
    });
    stream.end(bytes);
  });
}
export async function removeFile(id:string,mime:string) {
  const options={...settings(),resource_type:"raw",type:"authenticated",invalidate:true};
  const result=await cloudinary.uploader.destroy(asset(id,mime),options);
  if(!["ok","not found"].includes(result.result)) throw new WorkspaceError("Cloudinary could not remove the document. Please retry.",502);
}
