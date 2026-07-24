import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { RoleBadge } from "../_components/role-badge";

export default async function AccountPage() {
  const cookieStore = await cookies();
  const role = cookieStore.get("role")?.value;
  const email = cookieStore.get("email")?.value;

  if (!role) {
    redirect("/login");
  }

  return (
    <div className="flex flex-1 items-center justify-center bg-zinc-50 px-4 py-16 dark:bg-black">
      <div className="w-full max-w-md rounded-2xl border border-black/[.08] bg-white p-8 shadow-sm dark:border-white/[.145] dark:bg-zinc-950">
        <h1 className="text-2xl font-semibold tracking-tight text-black dark:text-zinc-50">
          Account Settings
        </h1>
        <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
          Your account details.
        </p>

        <dl className="mt-6 flex flex-col gap-4">
          <div>
            <dt className="text-xs font-medium uppercase tracking-wide text-zinc-500 dark:text-zinc-500">
              Email
            </dt>
            <dd className="mt-1 text-sm text-black dark:text-zinc-50">
              {email ?? "—"}
            </dd>
          </div>
          <div>
            <dt className="text-xs font-medium uppercase tracking-wide text-zinc-500 dark:text-zinc-500">
              Role
            </dt>
            <dd className="mt-1">
              <RoleBadge role={role} />
            </dd>
          </div>
        </dl>
      </div>
    </div>
  );
}
