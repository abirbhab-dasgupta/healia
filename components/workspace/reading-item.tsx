"use client";
import { useState } from "react";
import {
  canExplain,
  type Instruction,
  type Language,
  type PageText,
} from "@/lib/workspace/integrity";
import { button, call, card, secondary, sub, Message, useAction } from "./ui";

export function ReadingItem({
  item,
  pages,
  language,
  contact,
}: {
  item: Instruction;
  pages: PageText[];
  language: Language;
  contact: string;
}) {
  const { entry, conflict, eligible } = item;
  const readable = canExplain(item);
  const action = useAction();
  const [confirm, setConfirm] = useState(false);
  const [explanation, setExplanation] = useState("");
  const [edit, setEdit] = useState("");
  const args = { id: item.docId, entryId: entry.id };
  return (
    <article
      id={"instruction-" + entry.id}
      className={card + " scroll-mt-6 space-y-3"}
    >
      <div className="flex flex-wrap justify-between gap-2 text-xs font-semibold text-ink-muted">
        <span>{entry.kind}</span>
        <span>Page {entry.page}</span>
      </div>
      <p className="m-0 text-lg font-medium leading-relaxed">
        {readable
          ? entry.value
          : conflict
            ? "The documents disagree about this instruction."
            : entry.kind === "Medication"
              ? "These medication details need clarification."
              : "This instruction needs a closer look."}
      </p>
      {!readable && (
        <p className="rounded-xl bg-amber-50 p-3 text-sm text-amber-950">
          {conflict
            ? "Compare this passage with your other documents and ask your clinic which instruction applies."
            : "Healia could not verify the complete instruction. Check the original with your care team."}{" "}
          {contact}
        </p>
      )}
      <details
        open={!readable || undefined}
        className="rounded-xl border border-border-soft p-3 text-sm"
      >
        <summary className="cursor-pointer font-medium">
          View original wording
        </summary>
        <blockquote className="mx-0 my-3 whitespace-pre-wrap border-l-2 border-brand pl-3">
          {entry.quote || "No readable excerpt."}
        </blockquote>
        <details>
          <summary className="cursor-pointer text-brand">
            Read full page {entry.page}
          </summary>
          <p className="whitespace-pre-wrap">
            {pages.find((p) => p.page === entry.page)?.text ||
              "Page text unavailable."}
          </p>
        </details>
      </details>
      {readable && (
        <div className="flex flex-wrap items-center gap-2">
          <button
            className={button}
            disabled={action.busy || !!explanation}
            onClick={() =>
              action.run(async () => {
                const r = await call<{ text: string }>("explain", {
                  ...args,
                  language,
                });
                setExplanation(r.text);
              }, false)
            }
          >
            {action.busy
              ? "Working…"
              : explanation
                ? "Explanation shown"
                : "Explain in " + language}
          </button>
          {eligible ? (
            <span className="text-sm font-semibold text-brand">
              Saved to care plan
            </span>
          ) : (
            <button className={secondary} onClick={() => setConfirm(true)}>
              Add to care plan
            </button>
          )}
        </div>
      )}
      {explanation && readable && (
        <div role="status" className="rounded-xl bg-brand-tint p-4">
          <strong>{language} explanation</strong>
          <p
            lang={{ English: "en", Hindi: "hi", Bengali: "bn" }[language]}
            className="mb-0 whitespace-pre-wrap"
          >
            {explanation}
          </p>
        </div>
      )}
      {confirm && readable && !eligible && (
        <div className="rounded-xl bg-sunken p-4">
          <p className={sub}>
            Does this match the original wording on page {entry.page}?
          </p>
          <blockquote className="mx-0 my-3 text-sm">{entry.quote}</blockquote>
          <button
            className={button}
            disabled={action.busy}
            onClick={() =>
              action.run(async () => {
                await call("review", { ...args, decision: "Confirmed" });
                setConfirm(false);
              })
            }
          >
            Confirm and save
          </button>{" "}
          <button className={secondary} onClick={() => setConfirm(false)}>
            Cancel
          </button>
        </div>
      )}
      {entry.edit && <p className={sub}>Your correction: {entry.edit}</p>}
      <details className="text-sm">
        <summary className="cursor-pointer text-ink-muted">
          Report a copying error
        </summary>
        <label className="mt-2 block">
          What was copied incorrectly?
          <textarea
            className="my-2 block w-full rounded-lg border p-3"
            value={edit}
            maxLength={1500}
            onChange={(e) => setEdit(e.target.value)}
          />
        </label>
        <button
          className={secondary}
          disabled={action.busy || !edit.trim()}
          onClick={() =>
            action.run(async () => {
              await call("review", { ...args, decision: "Corrected", edit });
              setEdit("");
              setExplanation("");
            })
          }
        >
          Record correction
        </button>
      </details>
      <Message text={action.error} />
    </article>
  );
}
