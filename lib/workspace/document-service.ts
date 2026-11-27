import "server-only";
import { randomUUID, createHash } from "node:crypto";
import { and, eq, ne } from "drizzle-orm";
import { document } from "../db/schema";
import { assess, type Candidate, type Entry, type PageText } from "./integrity";
import { audit, findDoc, locked, owned, throttle } from "./repository";
import { WorkspaceError } from "./problem";
import * as storage from "./storage";

export async function beginUpload(
  owner: string,
  input: { name: string; mime: string; size: number; category: string },
) {
  storage.validateUpload(input.name, input.mime, input.size);
  const id = randomUUID();
  storage.settings();
  const url = "/api/documents/"+id+"/upload";
  await locked(owner, async (tx) => {
    await throttle(tx, owner, "upload", 20);
    await tx
      .insert(document)
      .values({ owner, id, ...input, status: "Awaiting upload" });
    await audit(tx, owner, "upload", id);
  });
  return { id, url };
}
export async function receiveUpload(owner:string,id:string,body:ReadableStream<Uint8Array>,mime:string) {
  await locked(owner,async tx=>{
    const doc=await findDoc(owner,id,tx);
    if(doc.status!=="Awaiting upload" || mime!==doc.mime)throw new WorkspaceError("Upload does not match this document.",409);
    const reader=body.getReader(),chunks:Uint8Array[]=[];
    let size=0;
    try {
      while(true){
        const {done,value}=await reader.read();if(done)break;
        size+=value.length;
        if(size>doc.size || size>storage.maxBytes()){await reader.cancel();throw new WorkspaceError("Upload too large.",413);}
        chunks.push(value);
      }
    } finally {reader.releaseLock();}
    if(size!==doc.size)throw new WorkspaceError("Incomplete upload.");
    const bytes=Buffer.concat(chunks);
    storage.validateBytes(bytes,mime);
    await storage.storeOriginal(id,bytes,mime);
  });
}
export async function finalise(owner: string, id: string) {
  await locked(owner, async (tx) => {
    const doc = await findDoc(owner, id, tx);
    if (doc.status !== "Awaiting upload") return;
    const bytes = await storage.readFile(id, doc.size, doc.mime);
    storage.validateBytes(bytes, doc.mime);
    const digest = createHash("sha256").update(bytes).digest("hex");
    const [duplicate] = await tx
      .select({ id: document.id })
      .from(document)
      .where(
        and(
          eq(document.owner, owner),
          eq(document.digest, digest),
          ne(document.id, id),
        ),
      );
    if (duplicate)
      throw new WorkspaceError(
        "This document is already in your library. Remove the unfinished upload.",
        409,
      );

    await tx
      .update(document)
      .set({ status: "Ready to process", digest })
      .where(owned(owner, id));
    await audit(tx, owner, "stored", id);
  });
}
type Extractor = (pages: PageText[]) => Promise<Candidate[]>;
const geminiExtract: Extractor = async (pages) =>
  (await import("./ai")).extract(pages);
export async function processDocument(
  owner: string,
  id: string,
  extract: Extractor = geminiExtract,
) {
  const lease = randomUUID();
  const doc = await locked(owner, async (tx) => {
    const d = await findDoc(owner, id, tx);
    if (d.status === "Ready for review") return null;
    const expired =
      d.status === "Processing" &&
      d.updatedAt.getTime() < Date.now() - 10 * 60000;
    if (!["Ready to process", "Needs attention"].includes(d.status) && !expired)
      throw new WorkspaceError("This document is not ready to process.", 409);
    await throttle(tx, owner, "process", 10);
    await tx
      .update(document)
      .set({ status: "Processing", error: null, lease })
      .where(owned(owner, id));
    await audit(tx, owner, "process", id);
    return d;
  });
  if (!doc) return;
  try {
    const { readPages } = await import("./pages");
    const pages = await readPages(
      await storage.readFile(id, doc.size, doc.mime),
      doc.mime,
    );
    const candidates = await extract(pages);
    const entries: Entry[] = candidates.map((c) => ({
      ...c,
      id: randomUUID(),
      evidence: assess(c, pages),
      review: "Pending",
      complete: false,
    }));
    await locked(owner, async (tx) => {
      const changed = await tx
        .update(document)
        .set({
          pages,
          entries,
          status: "Ready for review",
          error: null,
          lease: null,
        })
        .where(and(owned(owner, id), eq(document.lease, lease)))
        .returning({ id: document.id });
      if (!changed.length)
        throw new WorkspaceError(
          "Processing was superseded or the document was removed.",
          409,
        );
      await audit(tx, owner, "extracted", id);
    });
  } catch (error) {
    const message =
      error instanceof WorkspaceError
        ? error.message
        : "Document processing failed. Check the file and service configuration, then retry.";
    await locked(owner, async (tx) => {
      await tx
        .update(document)
        .set({ status: "Needs attention", error: message, lease: null })
        .where(and(owned(owner, id), eq(document.lease, lease)));
    });
    throw new WorkspaceError(
      message,
      error instanceof WorkspaceError ? error.status : 502,
    );
  }
}
export async function removeDocument(owner: string, id: string) {
  await locked(owner, async (tx) => {
    await findDoc(owner, id, tx);
    await tx
      .update(document)
      .set({ status: "Removing", lease: null, entries: [], pages: [] })
      .where(owned(owner, id));
  });
  const doc=await findDoc(owner,id);
  await storage.removeFile(id,doc.mime);
  await locked(owner, async (tx) => {
    await tx.delete(document).where(owned(owner, id));
    await audit(tx, owner, "deleted", id);
  });
}
export async function preview(owner: string, id: string) {
  const doc = await findDoc(owner, id);
  if (doc.status === "Removing")
    throw new WorkspaceError(
      "Document removal is in progress. Retry removal if needed.",
      409,
    );
  if (doc.status === "Awaiting upload")
    throw new WorkspaceError(
      "Finish uploading before opening the original.",
      409,
    );
  return { url: await storage.previewURL(id,doc.mime) };
}
