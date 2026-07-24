import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { query } from "@/lib/db";

export const dynamic = "force-dynamic";

type IntakeStatus = "Pending" | "In Review" | "Approved" | "Rejected";

type Intake = {
  id: number;
  client_name: string;
  contact_email: string;
  project_type: string;
  status: IntakeStatus;
  submitted_at: string;
  notes: string | null;
};

const STATUS_BADGE: Record<IntakeStatus, string> = {
  Pending:
    "bg-amber-100 text-amber-800 dark:bg-amber-900/40 dark:text-amber-400",
  "In Review":
    "bg-blue-100 text-blue-800 dark:bg-blue-900/40 dark:text-blue-400",
  Approved:
    "bg-green-100 text-green-800 dark:bg-green-900/40 dark:text-green-400",
  Rejected: "bg-red-100 text-red-800 dark:bg-red-900/40 dark:text-red-400",
};

const STATUS_ACCENT: Record<IntakeStatus, string> = {
  Pending: "bg-amber-400",
  "In Review": "bg-blue-400",
  Approved: "bg-green-400",
  Rejected: "bg-red-400",
};

export default async function IntakesPage() {
  const cookieStore = await cookies();
  const role = cookieStore.get("role")?.value;

  if (!role) {
    redirect("/login");
  }

  const { rows: intakes } = await query<Intake>(
    `SELECT id, client_name, contact_email, project_type, status, submitted_at, notes
     FROM intakes
     ORDER BY submitted_at DESC`,
  );

  return (
    <div className="flex-1 bg-zinc-50 px-4 py-10 dark:bg-black sm:px-8">
      <div className="mx-auto max-w-5xl">
        <div className="flex items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-semibold tracking-tight text-black dark:text-zinc-50">
              Client Intakes
            </h1>
            <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
              Review submitted intake requests.
            </p>
          </div>
          <button
            type="button"
            className="shrink-0 rounded-full bg-foreground px-4 py-2 text-sm font-medium text-background transition-colors hover:bg-[#383838] dark:hover:bg-[#ccc]"
          >
            + New Intake
          </button>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {intakes.map((intake) => (
            <div
              key={intake.id}
              className="overflow-hidden rounded-2xl border border-black/[.08] bg-white shadow-sm dark:border-white/[.145] dark:bg-zinc-950"
            >
              <div className={`h-1.5 w-full ${STATUS_ACCENT[intake.status]}`} />
              <div className="p-5">
                <div className="flex items-start justify-between gap-2">
                  <h2 className="text-base font-semibold text-black dark:text-zinc-50">
                    {intake.client_name}
                  </h2>
                  <span
                    className={`inline-flex shrink-0 items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${STATUS_BADGE[intake.status]}`}
                  >
                    {intake.status}
                  </span>
                </div>
                <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
                  {intake.project_type}
                </p>
                <p className="mt-3 text-xs text-zinc-500 dark:text-zinc-500">
                  Submitted{" "}
                  {new Date(intake.submitted_at).toLocaleDateString("en-US", {
                    year: "numeric",
                    month: "short",
                    day: "numeric",
                  })}
                </p>
                {intake.notes && (
                  <p className="mt-3 line-clamp-2 text-sm text-zinc-600 dark:text-zinc-400">
                    {intake.notes}
                  </p>
                )}
              </div>
            </div>
          ))}
        </div>

        {intakes.length === 0 && (
          <p className="mt-8 text-sm text-zinc-500 dark:text-zinc-500">
            No intakes yet.
          </p>
        )}
      </div>
    </div>
  );
}
