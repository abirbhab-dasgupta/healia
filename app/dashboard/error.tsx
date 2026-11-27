"use client";
import Link from "next/link";
export default function ErrorPage({ reset }: { reset: () => void }) {
  return (
    <main id="main" className="mx-auto max-w-xl p-8">
      <h1 className="font-display text-4xl font-normal text-deep-pine">
        Your workspace couldn’t load.
      </h1>
      <p>Check your connection and try again.</p>
      <button
        className="rounded-xl bg-deep-pine px-4 py-3 text-white"
        onClick={reset}
      >
        Try again
      </button>{" "}
      <Link href="/logout" className="p-3 underline">
        Sign out
      </Link>
    </main>
  );
}
