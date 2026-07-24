import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { logout } from "@/app/login/actions";

export default async function DashboardPage() {
  const cookieStore = await cookies();
  const role = cookieStore.get("role")?.value;

  if (!role) {
    redirect("/login");
  }

  return (
    <div className="flex flex-1 items-center justify-center bg-zinc-50 px-4 py-16 dark:bg-black">
      <div className="flex flex-col items-center gap-4">
        <p className="text-lg text-black dark:text-zinc-50">
          Welcome, you are logged in as {role}
        </p>
        <form action={logout}>
          <button
            type="submit"
            className="rounded-full border border-black/[.15] px-4 py-1.5 text-sm font-medium text-black transition-colors hover:bg-black/[.05] dark:border-white/[.2] dark:text-zinc-50 dark:hover:bg-white/[.1]"
          >
            Log out
          </button>
        </form>
      </div>
    </div>
  );
}
