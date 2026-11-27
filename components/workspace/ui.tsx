"use client";
import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";

export const card = "rounded-2xl border border-border-soft bg-white p-5 sm:p-7";
export const button =
  "inline-flex min-h-11 cursor-pointer items-center justify-center gap-2 rounded-xl bg-deep-pine px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-brand disabled:cursor-wait disabled:opacity-50";
export const secondary =
  "inline-flex min-h-10 cursor-pointer items-center justify-center gap-2 rounded-xl border border-border-soft bg-white px-4 py-2 text-sm font-semibold text-deep-pine hover:bg-brand-tint disabled:opacity-50";
export const input =
  "mt-2 block min-h-11 min-w-0 max-w-full w-full rounded-xl border border-border-soft bg-white px-3 py-2 text-base sm:text-sm text-ink focus:border-brand focus:outline-brand";
export const label = "block text-sm font-semibold text-ink-secondary";
export const title =
  "m-0 font-display text-[clamp(2rem,4vw,3.25rem)] leading-tight font-normal tracking-tight text-deep-pine";
export const sub = "my-2 max-w-2xl text-sm leading-6 text-ink-muted";
export const section = "m-0 font-display text-2xl font-normal text-deep-pine";
export async function call<T = { ok: boolean }>(
  action: string,
  body: unknown,
): Promise<T> {
  const r = await fetch("/api/workspace/" + action, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
  if (r.status === 401) {
    window.location.replace("/login");
    throw new Error("Sign in again.");
  }
  const data = await r
    .json()
    .catch(() => ({ error: "The request could not be completed." }));
  if (!r.ok) throw new Error(data.error || "Please retry.");
  return data;
}
export function useAction() {
  const router = useRouter();
  const [pending, start] = useTransition();
  const [working, setWorking] = useState(false);
  const [error, setError] = useState("");
  async function run(fn: () => Promise<void>, refresh = true) {
    if (working || pending) return;
    setWorking(true);
    setError("");
    try {
      await fn();
    } catch (e) {
      setError(e instanceof Error ? e.message : "Please try again.");
    } finally {
      if (refresh) start(() => router.refresh());
      setWorking(false);
    }
  }
  return { busy: working || pending, error, run };
}
export function Message({ text }: { text: string }) {
  return text ? (
    <p
      role="alert"
      className="my-3 rounded-xl bg-red-50 p-3 text-sm text-red-900"
    >
      {text}
    </p>
  ) : null;
}
export function Status({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-block rounded-full bg-sunken px-3 py-1 text-xs font-medium text-ink-secondary">
      {children}
    </span>
  );
}
