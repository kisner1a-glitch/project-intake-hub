import Link from "next/link";
import { cookies } from "next/headers";
import { RoleBadge } from "./_components/role-badge";
import { AccountMenu } from "./_components/account-menu";

export default async function DashboardLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const cookieStore = await cookies();
  const role = cookieStore.get("role")?.value;
  const email = cookieStore.get("email")?.value;

  return (
    <div className="flex flex-1 flex-col">
      <nav className="border-b border-black/[.08] bg-white px-6 py-3 dark:border-white/[.145] dark:bg-zinc-950">
        <div className="mx-auto flex max-w-5xl items-center justify-between gap-6">
          <div className="flex items-center gap-6">
            <span className="text-sm font-semibold text-black dark:text-zinc-50">
              Project Intake Hub
            </span>
            <Link
              href="/dashboard"
              className="text-sm font-medium text-black transition-colors hover:text-zinc-600 dark:text-zinc-50 dark:hover:text-zinc-300"
            >
              Dashboard
            </Link>
            <Link
              href="/dashboard/intakes"
              className="text-sm font-medium text-black transition-colors hover:text-zinc-600 dark:text-zinc-50 dark:hover:text-zinc-300"
            >
              Intakes
            </Link>
          </div>

          <div className="flex items-center gap-3">
            {email && (
              <span className="text-sm text-zinc-600 dark:text-zinc-400">
                {email}
              </span>
            )}
            {role && <RoleBadge role={role} />}
            <AccountMenu email={email ?? ""} />
          </div>
        </div>
      </nav>
      <div className="flex flex-1 flex-col">{children}</div>
    </div>
  );
}
