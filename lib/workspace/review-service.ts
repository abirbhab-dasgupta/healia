import { document } from "../db/schema";
import { careItems, canExplain, type Entry, type Language } from "./integrity";
import {
  audit,
  documents,
  findDoc,
  locked,
  owned,
  throttle,
} from "./repository";
import { WorkspaceError } from "./problem";

export async function review(
  owner: string,
  id: string,
  entryId: string,
  decision: Entry["review"],
  edit?: string,
) {
  return locked(owner, async (tx) => {
    const doc = await findDoc(owner, id, tx);
    const entry = doc.entries.find((e) => e.id === entryId);
    if (!entry) throw new WorkspaceError("Instruction not found.", 404);
    if (
      decision === "Confirmed" &&
      (entry.evidence !== "Matched" ||
        entry.edit ||
        careItems(await documents(owner, tx)).find(
          (i) => i.entry.id === entryId,
        )?.conflict)
    )
      throw new WorkspaceError("This instruction requires clarification.", 409);
    if (decision === "Corrected" && !edit?.trim())
      throw new WorkspaceError("Enter your correction.");
    await tx
      .update(document)
      .set({
        entries: doc.entries.map((e) =>
          e.id === entryId
            ? {
                ...e,
                review: decision,
                edit: decision === "Corrected" ? edit : e.edit,
                complete: false,
              }
            : e,
        ),
      })
      .where(owned(owner, id));
    await audit(tx, owner, decision, id, entryId);
  });
}
export async function task(
  owner: string,
  id: string,
  entryId: string,
  complete: boolean,
) {
  return locked(owner, async (tx) => {
    const doc = await findDoc(owner, id, tx);
    const item = careItems(await documents(owner, tx)).find(
      (i) => i.docId === id && i.entry.id === entryId,
    );
    if (!item?.eligible || !item.date)
      throw new WorkspaceError(
        "Only reviewed organisational tasks with documented dates can be completed.",
        409,
      );
    await tx
      .update(document)
      .set({
        entries: doc.entries.map((e) =>
          e.id === entryId ? { ...e, complete } : e,
        ),
      })
      .where(owned(owner, id));
    await audit(
      tx,
      owner,
      complete ? "task complete" : "task reopened",
      id,
      entryId,
    );
  });
}
export async function explanation(
  owner: string,
  id: string,
  entryId: string,
  language: Language,
) {
  const eligible = async () =>
    careItems(await documents(owner)).find(
      (i) => i.docId === id && i.entry.id === entryId && canExplain(i),
    );
  const item = await eligible();
  if (!item)
    throw new WorkspaceError(
      "This instruction cannot be explained reliably. Check the original and ask your clinic.",
      409,
    );
  await locked(owner, async (tx) => {
    await throttle(tx, owner, "explain", 30);
    await audit(tx, owner, "explain", id, entryId);
  });
  const { explain } = await import("./ai");
  const text = await explain(item.entry, language);
  if (!(await eligible()))
    throw new WorkspaceError("The instruction changed. Review it again.", 409);
  return { text, language };
}
