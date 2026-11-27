import { getSession } from "@/lib/session";
import { receiveUpload } from "@/lib/workspace/document-service";
import { WorkspaceError } from "@/lib/workspace/problem";
import { z } from "zod";

export async function PUT(request:Request,context:{params:Promise<{id:string}>}) {
  try {
    const session=await getSession();
    if(!session)return Response.json({error:"Sign in to continue."},{status:401});
    if(request.headers.get("origin")!==new URL(process.env.BETTER_AUTH_URL || request.url).origin)return Response.json({error:"Invalid origin."},{status:403});
    const {id}=await context.params;
    if(!z.uuid().safeParse(id).success || !request.body)return Response.json({error:"Invalid upload."},{status:400});
    await receiveUpload(session.user.id,id,request.body,request.headers.get("content-type") || "");
    return Response.json({ok:true});
  } catch(error) {
    return Response.json({error:error instanceof WorkspaceError?error.message:"Upload unavailable."},{status:error instanceof WorkspaceError?error.status:503});
  }
}
