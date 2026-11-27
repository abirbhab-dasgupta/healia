import Link from "next/link";
import {
  LayoutDashboard,
  Files,
  CalendarCheck,
  Settings,
  LogOut,
} from "lucide-react";
import { Logo } from "@/components/landing/logo";
import type { Workspace, PageText } from "@/lib/workspace/integrity";
import { Home } from "./home";
import { Library } from "./library";
import { Review } from "./review";
import { ProfileForm } from "./profile";
import { Plan } from "./plan";
const nav = [
  { slug: "", label: "Overview", icon: LayoutDashboard },
  { slug: "documents", label: "Documents", icon: Files },
  { slug: "care-plan", label: "Care plan", icon: CalendarCheck },
  { slug: "settings", label: "Preferences", icon: Settings },
];
export function WorkspaceShell({
  data,
  view,
  pages,
  events,
}: {
  data: Workspace;
  view: string[];
  pages: PageText[];
  events: { id: string; action: string; time: string }[];
}) {
  const slug = view[0] || "";
  const name = data.profile?.name || data.userName;
  const doc = data.documents.find((d) => d.id === view[1]);
  return (
    <div className="min-h-svh bg-canvas text-ink lg:grid lg:grid-cols-[220px_minmax(0,1fr)] xl:grid-cols-[240px_minmax(0,1fr)]">
      <aside className="border-b border-border-soft bg-[#f4f5ef] px-4 py-4 lg:sticky lg:top-0 lg:flex lg:h-svh lg:overflow-y-auto lg:flex-col lg:border-r lg:border-b-0 lg:px-5 lg:py-7">
        <div className="flex items-center justify-between">
          <Link href="/dashboard" aria-label="Healia overview">
            <Logo className="h-9 w-auto" />
          </Link>
          <Link
            className="rounded-lg p-2 text-deep-pine lg:hidden"
            href="/logout"
            aria-label="Sign out"
          >
            <LogOut size={18} />
          </Link>
        </div>
        <nav
          aria-label="Patient workspace"
          className="mt-4 grid grid-cols-2 gap-1 min-[480px]:grid-cols-4 lg:mt-10 lg:flex lg:flex-col"
        >
          {nav.map((n) => (
            <Link
              key={n.slug}
              aria-current={slug === n.slug ? "page" : undefined}
              className="flex min-h-11 min-w-0 flex-col items-center justify-center gap-1 rounded-xl px-1 py-2 text-xs lg:flex-row lg:justify-start lg:gap-3 lg:px-3 lg:py-3 lg:text-sm font-medium text-ink-secondary hover:bg-white aria-[current=page]:bg-deep-pine aria-[current=page]:text-white"
              href={"/dashboard" + (n.slug ? "/" + n.slug : "")}
            >
              <n.icon size={17} />
              {n.label}
            </Link>
          ))}
        </nav>
        <div className="mt-auto hidden items-center gap-3 border-t border-border-soft pt-5 lg:flex">
          <span className="grid size-10 shrink-0 place-items-center rounded-full bg-brand-tint font-display text-lg text-deep-pine">
            {name[0]}
          </span>
          <div className="min-w-0 flex-1">
            <strong className="block truncate text-sm">{name}</strong>
            <small className="text-ink-muted">Patient workspace</small>
          </div>
          <Link className="p-2" href="/logout" aria-label="Sign out">
            <LogOut size={17} />
          </Link>
        </div>
      </aside>
      <main
        id="main"
        className="mx-auto min-w-0 w-full max-w-[1320px] [overflow-wrap:anywhere] px-5 py-8 sm:px-8 lg:px-12 lg:py-12"
      >
        {!data.profile || slug === "settings" ? (
          <ProfileForm data={data} />
        ) : slug === "documents" ? (
          doc ? (
            <Review
              key={doc.id}
              doc={doc}
              docs={data.documents}
              pages={pages}
              contact={data.profile.contact}
              language={data.profile.language}
            />
          ) : (
            <Library docs={data.documents} limits={data.limits} />
          )
        ) : slug === "care-plan" ? (
          <Plan data={data} />
        ) : (
          <Home data={data} />
        )}
        {doc && data.profile && events.length > 0 && (
          <details className="mt-6 rounded-2xl border border-border-soft bg-white p-5">
            <summary className="cursor-pointer font-medium text-deep-pine">
              Document activity
            </summary>
            <ol className="m-0 mt-4 list-none space-y-2 p-0">
              {events.map((e) => (
                <li
                  key={e.id}
                  className="flex flex-wrap justify-between gap-3 text-sm"
                >
                  <span className="capitalize">{e.action}</span>
                  <time className="text-ink-muted" dateTime={e.time}>
                    {e.time.slice(0, 16).replace("T", " ")} UTC
                  </time>
                </li>
              ))}
            </ol>
          </details>
        )}
      </main>
    </div>
  );
}
