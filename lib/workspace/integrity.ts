export type Language = "English" | "Bengali" | "Hindi";
export type Kind = "Follow-up" | "Test" | "Medication" | "Home care" | "Other";
export type MedicineDetails = Record<
  "name" | "strength" | "dose" | "route" | "frequency" | "duration",
  string | null
>;
export type PageText = { page: number; text: string; reliable: boolean };
export type Candidate = {
  kind: Kind;
  subject: string;
  value: string | null;
  quote: string;
  page: number;
  unclear: boolean;
  medicine?: MedicineDetails | null;
};
export type Entry = Candidate & {
  id: string;
  evidence: "Matched" | "Partial" | "Unreadable" | "Unsupported";
  review: "Pending" | "Confirmed" | "Corrected" | "Dismissed" | "Clarify";
  edit?: string;
  complete: boolean;
};
export type DocumentView = {
  id: string;
  name: string;
  category: string;
  status: string;
  error: string | null;
  createdAt: string;
  entries: Entry[];
};
export type Profile = { name: string; language: Language; contact: string };
export type Workspace = {
  limits: { megabytes: number; pages: number };
  profile: Profile | null;
  userName: string;
  documents: DocumentView[];
};
const normal = (s: string) => s.normalize("NFC").replace(/\s+/g, " ").trim();
export function preservesQuantities(original: string, explanation: string) {
  const tokens = (text: string) =>
    Array.from(
      text.matchAll(
        /\d+(?:[.,:/-]\d+)*(?:\s*(?:mcg|µg|mg|kg|mL|mmHg|mmol\/L|cm|mm|g|L|%)\b)?/gi,
      ),
      (m) => m[0].replace(/\s+/g, ""),
    )
      .sort()
      .join("|");
  return tokens(original) === tokens(explanation);
}
function subjectKey(e: Entry) {
  const key = normal(e.medicine?.name || e.subject).toLowerCase();
  if (e.kind !== "Follow-up") return key;
  return key
    .replace(
      /\b(?:follow[ -]?up|outpatient|appointment|clinic|review|visit)\b/g,
      "",
    )
    .replace(/\s+/g, " ")
    .trim();
}
export function assess(item: Candidate, pages: PageText[]): Entry["evidence"] {
  const source = pages.find((p) => p.page === item.page);
  if (!source || !item.quote.trim()) return "Unsupported";
  if (item.unclear || !source.reliable || !item.value?.trim())
    return "Unreadable";
  if (!normal(source.text).includes(normal(item.quote))) return "Unsupported";
  if (item.kind === "Medication" && /\b(illegible|unreadable|obscured)\b/i.test(item.quote)) return "Unreadable";
  if (
    item.kind === "Medication" &&
    (!item.medicine?.name || !item.medicine.dose || !item.medicine.frequency)
  )
    return "Unreadable";
  if (
    item.medicine &&
    Object.values(item.medicine).some(
      (value) => value && !normal(item.quote).includes(normal(value)),
    )
  )
    return "Partial";
  const quote = normal(item.quote);
  const value = normal(item.value);
  if (quote === value) return "Matched";
  if (item.kind === "Medication" && item.medicine?.name && item.medicine.strength) {
    const label = normal(item.medicine.name + " " + item.medicine.strength);
    const line = quote.replace(/^\d+[.)]\s+/, "");
    if (["", " tablet", " capsule"].some(form => line === label + form + ": " + value)) return "Matched";
  }
  return "Partial";
}
export function explicitDate(value: string) {
  const months = "January February March April May June July August September October November December".toLowerCase().split(" ");
  value = value.replace(/\b(\d{1,2})\s+(January|February|March|April|May|June|July|August|September|October|November|December)\s+(\d{4})\b/gi,
    (_, day, month:string, year) => day + "/" + (months.indexOf(month.toLowerCase()) + 1) + "/" + year);
  const matches = [
    ...value.matchAll(
      /\b(?:(\d{4})-(\d{2})-(\d{2})|(\d{1,2})\/(\d{1,2})\/(\d{4}))\b/g,
    ),
  ];
  if (matches.length !== 1) return null;
  const [, y, m, d, day, month, year] = matches[0];
  const iso = [
    y || year,
    (m || month).padStart(2, "0"),
    (d || day).padStart(2, "0"),
  ].join("-");
  const date = new Date(iso + "T00:00:00Z");
  return Number.isFinite(+date) && date.toISOString().slice(0, 10) === iso
    ? iso
    : null;
}
export function careItems(docs: DocumentView[]) {
  const rows = docs.flatMap((doc) =>
    doc.entries.map((entry) => ({ doc, entry })),
  );
  return rows.map(({ doc, entry }) => {
    const conflict = rows.some((other) => {
      const b = other.entry;
      if (
        b.id === entry.id ||
        b.kind !== entry.kind ||
        !b.value ||
        !entry.value
      )
        return false;
      const aDate = explicitDate(entry.value),
        bDate = explicitDate(b.value);
      const subject = subjectKey(entry),
        otherSubject = subjectKey(b);
      if (
        entry.kind === "Follow-up" &&
        (!subject || !otherSubject || subject === otherSubject) &&
        aDate &&
        bDate &&
        aDate !== bDate
      )
        return true;
      return (
        otherSubject === subject && normal(b.value) !== normal(entry.value)
      );
    });
    const eligible =
      !conflict &&
      !entry.edit &&
      entry.evidence === "Matched" &&
      entry.review === "Confirmed";
    const date =
      eligible && ["Test", "Follow-up"].includes(entry.kind)
        ? explicitDate(entry.value || "")
        : null;
    return {
      docId: doc.id,
      docName: doc.name,
      entry,
      conflict,
      eligible,
      date,
    };
  });
}

export type Instruction = ReturnType<typeof careItems>[number];
export function canExplain({entry,conflict}:Instruction) {
  return !conflict && entry.evidence === "Matched" && !entry.edit &&
    (entry.review === "Pending" || entry.review === "Confirmed");
}
