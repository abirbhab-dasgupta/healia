import { Suspense } from "react";
import { WorkspaceError } from "@/lib/workspace/problem";
import { notFound, redirect } from "next/navigation";
import { getSession } from "@/lib/session";
import { state, findDoc, history } from "@/lib/workspace/repository";
import { WorkspaceShell } from "@/components/workspace/shell";

export const metadata = {
  title: "Patient workspace | Healia",
  robots: { index: false, follow: false },
};
async function PatientPage({
  params,
}: {
  params: Promise<{ view?: string[] }>;
}) {
  const session = await getSession();
  if (!session) redirect("/login");
  const view = (await params).view || [];
  if (
    view.length > 2 ||
    (view[0] &&
      !["documents", "settings", "care-plan", "understand"].includes(
        view[0],
      )) ||
    (view.length === 2 && view[0] !== "documents")
  )
    notFound();
  if (view[0] === "understand") redirect("/dashboard/documents");
  const [data, detail, events] = await Promise.all([
    state(session.user.id, session.user.name),
    view[1]
      ? findDoc(session.user.id, view[1]).catch((error) => {
          if (error instanceof WorkspaceError && error.status === 404)
            notFound();
          throw error;
        })
      : null,
    view[1] ? history(session.user.id, view[1]) : [],
  ]);
  const pages = detail?.pages || [];
  return (
    <WorkspaceShell data={data} view={view} pages={pages} events={events} />
  );
}
export default function Dashboard({
  params,
}: {
  params: Promise<{ view?: string[] }>;
}) {
  return (
    <Suspense
      fallback={
        <main id="main" className="p-10 text-deep-pine" role="status">
          Opening your workspace…
        </main>
      }
    >
      <PatientPage params={params} />
    </Suspense>
  );
}
