import { auth } from "@/auth";
import { redirect } from "next/navigation";

export async function requireAdmin() {
  const session = await auth();

  if (!session || session.user.role !== "ADMIN") redirect("/unauthorized");

  return session;
}

export async function requireAdminEntry() {
  const session = await auth();
  if (!session || !["ADMIN", "DATA_ENTRY"].includes(session.user.role)) {
    redirect("/unauthorized");
  }
  return session;
}

export async function requireAdminAction() {
  const session = await auth();

  if (!session) {
    const err = new Error("Unauthorized");
    // Optionally add a code for upstream handling
    // @ts-expect-error attach status
    err.status = 401;
    throw err;
  }

  if (session.user.role !== "ADMIN") {
    const err = new Error("Forbidden");
    // @ts-expect-error attach status
    err.status = 403;
    throw err;
  }

  return session;
}

export async function requireAdminEntryAction() {
  const session = await auth();

  if (!session) {
    const err = new Error("Unauthorized");
    // @ts-expect-error attach status
    err.status = 401;
    throw err;
  }

  if (!["ADMIN", "DATA_ENTRY"].includes(session.user.role)) {
    const err = new Error("Forbidden");
    // @ts-expect-error attach status
    err.status = 403;
    throw err;
  }

  return session;
}
