"use client";
import Link from "next/link";
import { ArrowRight, CalendarDays } from "lucide-react";
import {
  careItems,
  canExplain,
  type Workspace,
} from "@/lib/workspace/integrity";
import { button, card, section, sub, title } from "./ui";
import { TaskProgress } from "./task-progress";
import { ReviewChart } from "./review-chart";
import { FileList } from "./library";
import { AuthAvatar } from "@/components/auth/avatar";

export function Home({ data }: { data: Workspace }) {
  const items = careItems(data.documents);
  const unclear = items.find(
    (i) => !canExplain(i) && i.entry.review !== "Dismissed",
  );
  const unfinished = data.documents.find((d) =>
    [
      "Awaiting upload",
      "Ready to process",
      "Needs attention",
      "Processing",
    ].includes(d.status),
  );
  const nextDoc =
    unfinished ||
    data.documents.find((d) => d.id === unclear?.docId) ||
    data.documents[0];
  const nextTask = items
    .filter((i) => i.eligible && i.date && !i.entry.complete)
    .sort((a, b) => a.date!.localeCompare(b.date!))[0];
  const step = unfinished
    ? "Finish reading your document"
    : unclear
      ? "Check an instruction with your clinic"
      : nextDoc
        ? "Read your latest document"
        : "Upload your discharge summary";
  const description = unfinished
    ? "Open the document to see its processing status and next step."
    : unclear
      ? "Healia found wording it cannot safely use. Open the original passage before contacting your clinic."
      : nextDoc
        ? "Open your paper to read its instructions or see what they mean in your preferred language."
        : "Choose a hospital PDF or image. Healia will find the instructions and show you where each one came from.";
  return (
    <>
      <h1 className={title}>Hello, {data.profile?.name.split(" ")[0]}.</h1>
      <p className={sub}>Your guide to the instructions you brought home.</p>
      <section className="relative my-6 overflow-hidden rounded-3xl border border-border-soft bg-sage p-5 sm:p-8">
        <div className="relative z-10 max-w-[75%]">
          <small className="font-semibold text-brand">Your next step</small>
          <h2 className={section + " mt-2 sm:text-4xl"}>{step}</h2>
          <p className={sub}>{description}</p>
          <Link
            className={button}
            href={
              nextDoc
                ? "/dashboard/documents/" +
                  nextDoc.id +
                  (unclear && !unfinished
                    ? "#instruction-" + unclear.entry.id
                    : "")
                : "/dashboard/documents"
            }
          >
            {nextDoc ? "Open document" : "Upload a document"}
            <ArrowRight size={16} />
          </Link>
        </div>
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-5 bottom-0 h-32 w-24 sm:right-1 sm:h-44 sm:w-36 [&>svg]:inset-0 [&>svg]:size-full"
        >
          <AuthAvatar />
        </div>
      </section>
      <div className="grid gap-4 xl:grid-cols-2">
        <section className={card}>
          <h2 className={section}>Next dated task</h2>
          {nextTask ? (
            <>
              <p className="flex items-center gap-2 font-semibold text-brand">
                <CalendarDays size={17} />
                {nextTask.date}
              </p>
              <p>{nextTask.entry.value}</p>
              <Link
                href="/dashboard/care-plan"
                className="text-brand underline"
              >
                Open care plan
              </Link>
            </>
          ) : (
            <p className={sub}>
              When you save an instruction with a written follow-up or test
              date, it appears here.
            </p>
          )}
          <TaskProgress items={items} />
        </section>
        <section className={card}>
          <h2 className={section}>Recent papers</h2>
          <FileList docs={data.documents.slice(0, 2)} />
          <Link
            className="text-sm text-brand underline"
            href="/dashboard/documents"
          >
            Open document library
          </Link>
        </section>
      </div>
      <ReviewChart items={items} />
    </>
  );
}
