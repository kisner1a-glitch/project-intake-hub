import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { logout } from "@/app/login/actions";

type FakeUser = {
  name: string;
  email: string;
  status: "pending" | "approved";
};

const FAKE_USERS: FakeUser[] = [
  { name: "Alice Nguyen", email: "alice@example.com", status: "pending" },
  { name: "Bob Martinez", email: "bob@example.com", status: "approved" },
  { name: "Carla Singh", email: "carla@example.com", status: "pending" },
  { name: "David Chen", email: "david@example.com", status: "approved" },
];

export default async function AdminPage() {
  const cookieStore = await cookies();
  const role = cookieStore.get("role")?.value;

  if (role !== "admin") {
    redirect("/dashboard");
  }

  return (
    <div className="flex flex-1 items-center justify-center bg-zinc-50 px-4 py-16 dark:bg-black">
      <div className="w-full max-w-2xl rounded-2xl border border-black/[.08] bg-white p-8 shadow-sm dark:border-white/[.145] dark:bg-zinc-950">
        <div className="flex items-start justify-between">
          <div>
            <h1 className="text-2xl font-semibold tracking-tight text-black dark:text-zinc-50">
              Admin dashboard
            </h1>
            <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
              Review pending user sign-ups.
            </p>
          </div>
          <form action={logout}>
            <button
              type="submit"
              className="rounded-full border border-black/[.15] px-4 py-1.5 text-sm font-medium text-black transition-colors hover:bg-black/[.05] dark:border-white/[.2] dark:text-zinc-50 dark:hover:bg-white/[.1]"
            >
              Log out
            </button>
          </form>
        </div>

        <div className="mt-6 overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-black/[.08] text-zinc-600 dark:border-white/[.145] dark:text-zinc-400">
                <th className="py-2 pr-4 font-medium">Name</th>
                <th className="py-2 pr-4 font-medium">Email</th>
                <th className="py-2 pr-4 font-medium">Status</th>
                <th className="py-2 pr-4 text-right font-medium">Action</th>
              </tr>
            </thead>
            <tbody>
              {FAKE_USERS.map((user) => (
                <tr
                  key={user.email}
                  className="border-b border-black/[.05] last:border-0 dark:border-white/[.08]"
                >
                  <td className="py-3 pr-4 text-black dark:text-zinc-50">
                    {user.name}
                  </td>
                  <td className="py-3 pr-4 text-zinc-600 dark:text-zinc-400">
                    {user.email}
                  </td>
                  <td className="py-3 pr-4">
                    <span
                      className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${
                        user.status === "approved"
                          ? "bg-green-100 text-green-800 dark:bg-green-900/40 dark:text-green-400"
                          : "bg-yellow-100 text-yellow-800 dark:bg-yellow-900/40 dark:text-yellow-400"
                      }`}
                    >
                      {user.status}
                    </span>
                  </td>
                  <td className="py-3 pr-4 text-right">
                    {user.status === "pending" ? (
                      <button
                        type="button"
                        className="rounded-full bg-foreground px-4 py-1.5 text-xs font-medium text-background transition-colors hover:bg-[#383838] dark:hover:bg-[#ccc]"
                      >
                        Approve
                      </button>
                    ) : (
                      <span className="text-xs text-zinc-400 dark:text-zinc-600">
                        —
                      </span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
