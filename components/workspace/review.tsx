"use client";
import { ReadingItem } from "./reading-item";
import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  careItems,
  type DocumentView,
  type PageText,
  type Language,
  canExplain,
} from "@/lib/workspace/integrity";
import {
  button,
  call,
  card,
  Message,
  secondary,
  section,
  Status,
  sub,
  title,
  useAction,
} from "./ui";
export function Review({
  doc,
  docs,
  pages,
  contact,
  language,
}: {
  doc: DocumentView;
  docs: DocumentView[];
  pages: PageText[];
  contact: string;
  language: Language;
}) {
  const action = useAction(),
    router = useRouter();
  const [preview, setPreview] = useState(""),
    [deleting, setDeleting] = useState(false);
  const items = careItems(docs).filter((i) => i.docId === doc.id);
  return (
    <>
      <Link className="text-sm text-brand" href="/dashboard/documents">
        ← Document library
      </Link>
      <h1 className={title + " mt-4 break-words"}>{doc.name}</h1>
      <div className="my-4 flex flex-wrap items-center gap-2">
        <Status>{doc.category}</Status>
        <Status>{doc.status === "Ready for review" ? "Ready to read" : doc.status}</Status>
      </div>
      <div className={card + " my-5"}>
        <div className="flex flex-wrap items-center gap-2">
          {doc.status === "Awaiting upload" ? (
            <button
              disabled={action.busy}
              className={button}
              onClick={() =>
                action.run(async () => {
                  await call("finalise", { id: doc.id });
                })
              }
            >
              Finish upload
            </button>
          ) : (
            <button
              className={secondary}
              disabled={action.busy}
              onClick={() =>
                action.run(async () => {
                  setPreview(
                    (await call<{ url: string }>("preview", { id: doc.id }))
                      .url,
                  );
                })
              }
            >
              Get original document
            </button>
          )}
          {preview && (
            <a
              href={preview}
              target="_blank"
              rel="noreferrer"
              className={secondary}
            >
              Open original ↗
            </a>
          )}
          {["Ready to process", "Needs attention", "Processing"].includes(
            doc.status,
          ) && (
            <button
              disabled={action.busy}
              className={button}
              onClick={() =>
                action.run(async () => {
                  await call("process", { id: doc.id });
                })
              }
            >
              {action.busy
                ? "Working…"
                : doc.status === "Ready to process"
                  ? "Extract instructions"
                  : "Retry processing"}
            </button>
          )}
          <button
            disabled={action.busy}
            className={secondary + " ml-auto"}
            onClick={() => setDeleting(true)}
          >
            Remove
          </button>
        </div>
        {deleting && (
          <div className="mt-4 border-t border-border-soft pt-4">
            <p className={sub}>
              Remove this original, its extracted instructions and its care-plan
              tasks?
            </p>
            <button className={secondary} onClick={() => setDeleting(false)}>
              Keep document
            </button>{" "}
            <button
              disabled={action.busy}
              className={button}
              onClick={() =>
                action.run(async () => {
                  await call("delete", { id: doc.id });
                  router.replace("/dashboard/documents");
                })
              }
            >
              Remove permanently
            </button>
          </div>
        )}
        <Message text={action.error || doc.error || ""} />
        <p className={sub} aria-live="polite">
          {action.busy
            ? "Working on your document…"
            : doc.status === "Awaiting upload"
              ? "If the file reached storage, finish the upload. Otherwise remove this attempt and upload again."
              : "Your original stays available while you read."}
        </p>
      </div>
      {["Ask your clinic", "Your instructions"].map((heading, index) => {
        const rows = items.filter(
          (i) =>
            i.entry.review !== "Dismissed" &&
            (index === 0 ? !canExplain(i) : canExplain(i)),
        );
        if (!rows.length) return null;
        return (
          <section key={heading} className="mt-7 space-y-3">
            <h2 className={section}>{heading}</h2>
            <p className={sub}>
              {index === 0
                ? "Keep these items separate until your clinic clarifies them."
                : "Read each instruction or choose an explanation. Saving it to your plan is optional."}
            </p>
            {rows.map((item) => (
              <ReadingItem
                key={item.entry.id + language}
                item={item}
                language={language}
                pages={pages}
                contact={contact}
              />
            ))}
          </section>
        );
      })}
      {doc.status === "Ready for review" && !items.length && (
        <p className={sub}>
          No instructions were found. Open the original document to check its
          wording.
        </p>
      )}
    </>
  );
}
