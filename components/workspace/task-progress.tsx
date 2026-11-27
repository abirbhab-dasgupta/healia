"use client";
import Link from "next/link";
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
} from "recharts";
import type { Instruction } from "@/lib/workspace/integrity";

export function TaskProgress({ items }: { items: Instruction[] }) {
  const dated = items.filter((i) => i.eligible && i.date);
  if (!dated.length) return null;
  const completed = dated.filter((i) => i.entry.complete).length,
    open = dated.length - completed;
  return (
    <div className="mt-4 border-t border-border-soft pt-4">
      <strong className="text-sm">Dated tasks in your plan</strong>
      <div className="h-8 min-w-0">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            layout="vertical"
            data={[{ name: "Tasks", open, completed }]}
            margin={{ left: 0, right: 0, top: 4, bottom: 4 }}
          >
            <XAxis hide type="number" domain={[0, dated.length]} />
            <YAxis hide type="category" dataKey="name" />
            <Tooltip />
            <Bar
              stackId="tasks"
              dataKey="open"
              name="Open"
              fill="var(--brand)"
              isAnimationActive={false}
            />
            <Bar
              stackId="tasks"
              dataKey="completed"
              name="Completed"
              fill="#8aa99b"
              isAnimationActive={false}
            />
          </BarChart>
        </ResponsiveContainer>
      </div>
      <div className="flex flex-wrap gap-4 text-sm text-brand">
        {open > 0 && (
          <Link href="/dashboard/care-plan#open" className="underline">
            {open} open
          </Link>
        )}
        {completed > 0 && (
          <Link href="/dashboard/care-plan#completed" className="underline">
            {completed} completed
          </Link>
        )}
      </div>
    </div>
  );
}
