"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { FileText, Upload } from "lucide-react";
import type { DocumentView } from "@/lib/workspace/integrity";
import {
  button,
  call,
  card,
  input,
  label,
  Message,
  section,
  Status,
  sub,
  title,
  useAction,
} from "./ui";

export function FileList({ docs }: { docs: DocumentView[] }) {
  return docs.length ? (
    <div className="divide-y divide-border-soft">
      {docs.map((doc) => (
        <Link
          href={"/dashboard/documents/" + doc.id}
          key={doc.id}
          className="grid min-w-0 grid-cols-[auto_minmax(0,1fr)] items-center gap-x-3 gap-y-1 py-4 max-sm:[&>span]:col-start-2 max-sm:[&>span]:justify-self-start sm:flex sm:gap-4 hover:text-brand"
        >
          <FileText size={22} className="shrink-0 text-brand" />
          <div className="min-w-0 flex-1">
            <strong className="block break-words text-sm sm:truncate">
              {doc.name}
            </strong>
            <span className="text-xs text-ink-muted">
              {doc.category} · {doc.createdAt.slice(0, 10)}
            </span>
          </div>
          <Status>{doc.status === "Ready for review" ? "Ready to read" : doc.status}</Status>
        </Link>
      ))}
    </div>
  ) : (
    <p className={sub}>Your uploaded documents will appear here.</p>
  );
}
export function Library({
  docs,
  limits,
}: {
  docs: DocumentView[];
  limits: { megabytes: number; pages: number };
}) {
  const action = useAction(),
    router = useRouter();
  const [stage, setStage] = useState("");
  return (
    <>
      <h1 className={title}>Your documents</h1>
      <p className={sub}>
        Choose a paper to read its instructions, see the original page, or save
        a follow-up.
      </p>
      {docs.length > 0 && (
        <section className={card + " my-5"}>
          <h2 className={section}>Choose a document to read</h2>
          <FileList docs={docs} />
        </section>
      )}
      <form
        className={card + " my-7 space-y-4"}
        onSubmit={(e) => {
          e.preventDefault();
          const form = new FormData(e.currentTarget);
          void action.run(async () => {
            const file = form.get("file");
            if (!(file instanceof File) || !file.size)
              throw new Error("Choose a document first.");
            setStage("Preparing upload…");
            const { id, url } = await call<{ id: string; url: string }>(
              "upload",
              {
                name: file.name,
                mime: file.type,
                size: file.size,
                category: form.get("category"),
              },
            );
            setStage("Uploading privately…");
            const sent = await fetch(url, {
              method: "PUT",
              headers: { "Content-Type": file.type },
              body: file,
            });
            if (!sent.ok)
              throw new Error(
                "Upload failed. Check the storage configuration or choose the file again.",
              );
            setStage("Checking file…");
            await call("finalise", { id });
            setStage("Reading your document…");
            try {
              await call("process", { id });
            } finally {
              router.push("/dashboard/documents/" + id);
            }
          });
        }}
      >
        <h2 className={section}>Add a hospital document</h2>
        <p className={sub}>
          Choose a synthetic PDF, JPG or PNG. Healia privately stores it and
          uses Gemini to find the instructions. Up to {limits.megabytes} MB per
          file and {limits.pages} pages per PDF.
        </p>
        <div className="grid gap-4 md:grid-cols-2">
          <label className={label}>
            Document type
            <select name="category" className={input}>
              {["Discharge summary", "Prescription", "Report", "Other"].map(
                (x) => (
                  <option key={x}>{x}</option>
                ),
              )}
            </select>
          </label>
          <label className={label}>
            Choose a file
            <input
              className={input + " file:mr-3 file:font-semibold"}
              name="file"
              type="file"
              required
              accept=".pdf,.jpg,.jpeg,.png"
            />
          </label>
        </div>
        <Message text={action.error} />
        <button className={button} disabled={action.busy}>
          <Upload size={16} />
          {action.busy ? stage : "Upload and read"}
        </button>
      </form>
    </>
  );
}
