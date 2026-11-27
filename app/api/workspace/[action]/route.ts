import { z } from "zod";
import { getSession } from "@/lib/session";
import { saveProfile, state } from "@/lib/workspace/repository";
import { WorkspaceError } from "@/lib/workspace/problem";
import {
  beginUpload,
  finalise,
  preview,
  processDocument,
  removeDocument,
} from "@/lib/workspace/document-service";
import { explanation, review, task } from "@/lib/workspace/review-service";

const language = z.enum(["English", "Bengali", "Hindi"]);
const doc = z.object({ id: z.uuid() });
const field = doc.extend({ entryId: z.uuid() });
const profile = z.object({
  name: z.string().trim().min(1).max(100),
  language,
  contact: z.string().trim().max(200),
});
type Context = { params: Promise<{ action: string }> };
const json = (body: unknown, status = 200) =>
  Response.json(body, {
    status,
    headers: { "Cache-Control": "private, no-store" },
  });
async function readBody(req: Request): Promise<unknown> {
  const reader = req.body?.getReader();
  if (!reader) throw new WorkspaceError("JSON body required.");
  const chunks: Uint8Array[] = [];
  let size = 0;
  try {
    while (true) {
      const { value, done } = await reader.read();
      if (done) break;
      size += value.byteLength;
      if (size > 10000) {
        await reader.cancel();
        throw new WorkspaceError("Request too large.", 413);
      }
      chunks.push(value);
    }
  } finally {
    reader.releaseLock();
  }
  try {
    return JSON.parse(Buffer.concat(chunks).toString("utf8"));
  } catch {
    throw new WorkspaceError("Invalid JSON.");
  }
}
async function requestHandler(req: Request, { params }: Context) {
  try {
    const { action } = await params;
    const session = await getSession();
    if (!session) return json({ error: "Sign in to continue." }, 401);
    const owner = session.user.id;
    if (req.method === "GET")
      return action === "state"
        ? json(await state(owner, session.user.name))
        : json({ error: "Not found." }, 404);
    if (
      req.headers.get("origin") !==
      new URL(process.env.BETTER_AUTH_URL || req.url).origin
    )
      return json({ error: "Invalid request origin." }, 403);
    if (!req.headers.get("content-type")?.startsWith("application/json"))
      return json({ error: "JSON required." }, 415);
    const body = await readBody(req);
    let result: unknown;
    switch (action) {
      case "profile":
        await saveProfile(owner, profile.parse(body));
        break;
      case "upload":
        result = await beginUpload(
          owner,
          z
            .object({
              name: z.string().trim().min(1).max(180),
              mime: z.string().max(80),
              size: z.number().int().positive(),
              category: z.enum([
                "Discharge summary",
                "Prescription",
                "Report",
                "Other",
              ]),
            })
            .parse(body),
        );
        break;
      case "finalise":
        await finalise(owner, doc.parse(body).id);
        break;
      case "process":
        await processDocument(owner, doc.parse(body).id);
        break;
      case "delete":
        await removeDocument(owner, doc.parse(body).id);
        break;
      case "preview":
        result = await preview(owner, doc.parse(body).id);
        break;
      case "review": {
        const v = field
          .extend({
            decision: z.enum([
              "Confirmed",
              "Corrected",
              "Dismissed",
              "Clarify",
            ]),
            edit: z.string().trim().max(1500).optional(),
          })
          .parse(body);
        await review(owner, v.id, v.entryId, v.decision, v.edit);
        break;
      }
      case "task": {
        const v = field.extend({ complete: z.boolean() }).parse(body);
        await task(owner, v.id, v.entryId, v.complete);
        break;
      }
      case "explain": {
        const v = field.extend({ language }).parse(body);
        result = await explanation(owner, v.id, v.entryId, v.language);
        break;
      }
      default:
        return json({ error: "Not found." }, 404);
    }
    return json(result || { ok: true });
  } catch (error) {
    if (error instanceof WorkspaceError)
      return json({ error: error.message }, error.status);
    if (error instanceof z.ZodError)
      return json({ error: "Check the submitted fields and try again." }, 400);
    return json(
      { error: "This service is unavailable. Please try again." },
      503,
    );
  }
}
export { requestHandler as GET, requestHandler as POST };
