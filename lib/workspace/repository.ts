import "server-only";
import { and, desc, eq, gte, sql } from "drizzle-orm";
import { database } from "../db/connection";
import { auditEvent, document, patient } from "../db/schema";
import { limit, WorkspaceError } from "./problem";
import type { DocumentView, Profile, Workspace } from "./integrity";
import { assess, type Entry, type PageText } from "./integrity";

function checkedEntries(entries: Entry[], pages: PageText[]) {
  return entries.map((entry) => {
    const evidence = assess(entry, pages);
    return {
      ...entry,
      evidence,
      value:
        evidence === "Matched" && entry.kind === "Medication"
          ? entry.quote
          : entry.value,
    };
  });
}

export type Tx = Parameters<
  Parameters<ReturnType<typeof database>["transaction"]>[0]
>[0];
export function locked<T>(owner: string, work: (tx: Tx) => Promise<T>) {
  return database().transaction(async (tx) => {
    await tx.execute(
      sql`select pg_advisory_xact_lock(hashtextextended(${owner}, 0))`,
    );
    return work(tx);
  });
}
export function owned(owner: string, id: string) {
  return and(eq(document.id, id), eq(document.owner, owner));
}
export async function findDoc(
  owner: string,
  id: string,
  db: Tx | ReturnType<typeof database> = database(),
) {
  const [row] = await db.select().from(document).where(owned(owner, id));
  if (!row) throw new WorkspaceError("Document not found.", 404);
  return { ...row, entries: checkedEntries(row.entries, row.pages) };
}
export async function documents(
  owner: string,
  db: Tx | ReturnType<typeof database> = database(),
): Promise<DocumentView[]> {
  const rows = await db
    .select({
      id: document.id,
      name: document.name,
      category: document.category,
      status: document.status,
      error: document.error,
      createdAt: document.createdAt,
      entries: document.entries,
      pages: document.pages,
    })
    .from(document)
    .where(eq(document.owner, owner))
    .orderBy(desc(document.createdAt));
  return rows.map(({ pages, ...row }) => ({
    ...row,
    entries: checkedEntries(row.entries, pages),
    createdAt: row.createdAt.toISOString(),
  }));
}
export async function state(
  owner: string,
  userName: string,
): Promise<Workspace> {
  const [profiles, docs] = await Promise.all([
    database()
      .select({
        name: patient.name,
        language: patient.language,
        contact: patient.contact,
      })
      .from(patient)
      .where(eq(patient.owner, owner)),
    documents(owner),
  ]);
  const [profile] = profiles;
  return {
    profile: profile || null,
    userName,
    limits: {
      megabytes: limit("MAX_UPLOAD_SIZE_MB", 10, 25),
      pages: limit("MAX_PDF_PAGES", 10, 30),
    },
    documents: docs,
  };
}
export async function history(owner: string, id: string) {
  const rows = await database()
    .select({
      id: auditEvent.id,
      action: auditEvent.action,
      time: auditEvent.createdAt,
    })
    .from(auditEvent)
    .where(and(eq(auditEvent.owner, owner), eq(auditEvent.docId, id)))
    .orderBy(desc(auditEvent.createdAt))
    .limit(50);
  return rows.map((r) => ({ ...r, time: r.time.toISOString() }));
}
export async function saveProfile(owner: string, profile: Profile) {
  await database()
    .insert(patient)
    .values({ owner, ...profile })
    .onConflictDoUpdate({ target: patient.owner, set: profile });
}
export function audit(
  tx: Tx,
  owner: string,
  action: string,
  docId?: string,
  entryId?: string,
) {
  return tx.insert(auditEvent).values({ owner, action, docId, entryId });
}
export async function throttle(
  tx: Tx,
  owner: string,
  action: string,
  maximum: number,
) {
  const recent = await tx
    .select({ id: auditEvent.id })
    .from(auditEvent)
    .where(
      and(
        eq(auditEvent.owner, owner),
        eq(auditEvent.action, action),
        gte(auditEvent.createdAt, new Date(Date.now() - 3600000)),
      ),
    )
    .limit(maximum);
  if (recent.length >= maximum)
    throw new WorkspaceError(
      "Hourly limit reached. Please try again later.",
      429,
    );
}
