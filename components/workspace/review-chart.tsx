"use client";

import Link from "next/link";
import { useState } from "react";
import {
  Bar,
  BarChart,
  LabelList,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import type { careItems } from "@/lib/workspace/integrity";
import { card, section, sub } from "./ui";

const groups = [
  "Ready to read",
  "Needs clarification",
  "In care plan",
  "Dismissed",
] as const;
type Group = (typeof groups)[number];
type Item = ReturnType<typeof careItems>[number];

function groupOf(item: Item): Group {
  if (item.entry.review === "Dismissed") return "Dismissed";
  if (item.eligible) return "In care plan";
  if (
    item.conflict ||
    item.entry.evidence !== "Matched" ||
    item.entry.review !== "Pending"
  )
    return "Needs clarification";
  return "Ready to read";
}

export function ReviewChart({ items }: { items: Item[] }) {
  const [selection, select] = useState<Group>();
  if (!items.length) return null;
  const data = groups.map((name) => ({
    name,
    count: items.filter((i) => groupOf(i) === name).length,
  }));
  const active = selection ?? data.find((row) => row.count > 0)!.name;
  const matches = items.filter((i) => groupOf(i) === active);
  return (
    <section
      className={card + " mt-5 min-w-0"}
      aria-labelledby="instruction-status"
    >
      <h2 className={section} id="instruction-status">
        Instruction overview
      </h2>
      <p className={sub}>
        Select a status to see the instructions and the pages they came from.
      </p>
      <div className="h-44 min-w-0">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            layout="vertical"
            data={data}
            margin={{ top: 4, bottom: 4, right: 30, left: 0 }}
          >
            <XAxis type="number" hide allowDecimals={false} />
            <YAxis
              type="category"
              dataKey="name"
              width={110}
              tickLine={false}
              axisLine={false}
              tick={{ fontSize: 11, fill: "var(--ink-secondary)" }}
            />
            <Tooltip cursor={{ fill: "var(--sunken)" }} />
            <Bar
              dataKey="count"
              name="Instructions"
              fill="var(--brand)"
              barSize={16}
              radius={[0, 4, 4, 0]}
              isAnimationActive={false}
              className="cursor-pointer"
              onClick={(_, index) => select(data[index].name)}
            >
              <LabelList
                dataKey="count"
                position="right"
                fill="var(--ink)"
                fontSize={12}
              />
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
      <div
        className="mt-3 flex flex-wrap gap-2"
        aria-label="Filter instructions"
      >
        {data.map((row) => (
          <button
            key={row.name}
            type="button"
            aria-pressed={active === row.name}
            onClick={() => select(row.name)}
            className="min-h-11 rounded-xl border border-border-soft px-3 text-xs font-semibold aria-pressed:bg-deep-pine aria-pressed:text-white"
          >
            {row.name} ({row.count})
          </button>
        ))}
      </div>
      <p className={sub} aria-live="polite">
        {active} · {matches.length}{" "}
        {matches.length === 1 ? "instruction" : "instructions"}
      </p>
      <ul className="m-0 max-h-72 list-none divide-y divide-border-soft overflow-auto p-0">
        {matches.map(({ docId, docName, entry }) => (
          <li key={entry.id}>
            <Link
              href={
                "/dashboard/documents/" + docId + "#instruction-" + entry.id
              }
              className="block py-3 text-sm hover:text-brand"
            >
              <strong>{entry.value || "Unreadable instruction"}</strong>
              <span className="mt-1 block text-xs text-ink-muted">
                {docName} · Page {entry.page}
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
