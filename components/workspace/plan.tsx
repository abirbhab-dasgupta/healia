"use client";
import Link from "next/link";
import { careItems, type Workspace } from "@/lib/workspace/integrity";
import {
  call,
  card,
  Message,
  secondary,
  section,
  sub,
  title,
  useAction,
} from "./ui";

export function Plan({ data }: { data: Workspace }) {
  const items = careItems(data.documents);
  const saved = items.filter((i) => i.eligible);
  const blocked = items.filter(
    (i) => i.entry.review === "Confirmed" && !i.eligible,
  );
  const action = useAction();
  const groups = [
    {
      id: "open",
      title: "Open dated tasks",
      items: saved
        .filter((i) => i.date && !i.entry.complete)
        .sort((a, b) => a.date!.localeCompare(b.date!)),
    },
    {
      id: "instructions",
      title: "Other saved instructions",
      items: saved.filter((i) => !i.date),
    },
    {
      id: "completed",
      title: "Completed tasks",
      items: saved.filter((i) => i.date && i.entry.complete),
    },
  ];
  return (
    <>
      <h1 className={title}>Your care plan</h1>
      <p className={sub}>
        Only instructions you checked and saved appear here. Dates come directly
        from your papers.
      </p>
      <Message text={action.error} />
      {blocked.length > 0 && (
        <section className={card + " my-5 bg-amber-50"}>
          <h2 className={section}>Check these with your clinic</h2>
          <p className={sub}>
            New information conflicts with {blocked.length} saved
            instruction(s). They are paused in your plan until your clinic
            clarifies what applies.
          </p>
          {blocked.map((i) => (
            <Link
              key={i.entry.id}
              className="block py-2 text-brand underline"
              href={
                "/dashboard/documents/" + i.docId + "#instruction-" + i.entry.id
              }
            >
              Check {i.docName} · Page {i.entry.page}
            </Link>
          ))}
        </section>
      )}
      {!saved.length && (
        <section className={card + " my-6"}>
          <h2 className={section}>Save your first instruction</h2>
          <p className={sub}>
            Open a document, choose “Add to care plan”, and compare the
            instruction with the original before saving it.
          </p>
          <Link className={secondary} href="/dashboard/documents">
            Choose a document
          </Link>
        </section>
      )}
      {groups
        .filter((g) => g.items.length)
        .map((g) => (
          <section id={g.id} key={g.title} className="mt-7">
            <h2 className={section}>{g.title}</h2>
            <div className="mt-3 space-y-3">
              {g.items.map((i) => (
                <article className={card} key={i.entry.id}>
                  {i.date && (
                    <time
                      dateTime={i.date}
                      className="font-semibold text-brand"
                    >
                      {i.date}
                    </time>
                  )}
                  <p className="my-2 text-lg">{i.entry.value}</p>
                  <Link
                    className="text-sm text-brand underline"
                    href={
                      "/dashboard/documents/" +
                      i.docId +
                      "#instruction-" +
                      i.entry.id
                    }
                  >
                    {i.docName} · Page {i.entry.page}
                  </Link>
                  {i.date && (
                    <div className="mt-3">
                      <button
                        disabled={action.busy}
                        className={secondary}
                        onClick={() =>
                          action.run(async () => {
                            await call("task", {
                              id: i.docId,
                              entryId: i.entry.id,
                              complete: !i.entry.complete,
                            });
                          })
                        }
                      >
                        {i.entry.complete
                          ? "Completed · Reopen task"
                          : "Mark task complete"}
                      </button>
                    </div>
                  )}
                </article>
              ))}
            </div>
          </section>
        ))}
    </>
  );
}
