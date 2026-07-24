"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";

const ADMIN_EMAIL = "admin@test.com";
const ADMIN_PASSWORD = "admin123";

export async function login(email: string, password: string) {
  // TODO: replace with real credential verification against Postgres once auth backend exists.
  const role = email === ADMIN_EMAIL && password === ADMIN_PASSWORD ? "admin" : "user";

  const cookieStore = await cookies();
  cookieStore.set("role", role, {
    httpOnly: true,
    sameSite: "lax",
    path: "/",
  });
  cookieStore.set("email", email, {
    httpOnly: true,
    sameSite: "lax",
    path: "/",
  });

  redirect(role === "admin" ? "/admin" : "/dashboard");
}

export async function logout() {
  const cookieStore = await cookies();
  cookieStore.delete("role");
  cookieStore.delete("email");

  redirect("/login");
}
