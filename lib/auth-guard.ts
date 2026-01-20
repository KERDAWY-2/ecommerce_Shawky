import { auth } from "@/auth";
import { prisma } from "@/db/prisma";
import { redirect } from "next/navigation";

export async function getUser() {
  const session = await auth();

  if (
    !session ||
    !(await prisma.user.findUnique({
      where: { id: session.user.id },
    }))
  ) {
    throw new Error("forbidden");
  }

  return session;
}

export async function requireAdmin() {
  const session = await getUser();

  if (session.user.role !== "ADMIN") {
    redirect("/unauthorized");
  }

  return session;
}

export async function requireAdminEntry() {
  const session = await getUser();

  if (!["ADMIN", "DATA_ENTRY"].includes(session.user.role)) {
    redirect("/unauthorized");
  }

  return session;
}

export async function requireAdminAction() {
  try {
    const session = await getUser();

    if (session.user.role !== "ADMIN") {
      const err = new Error("Forbidden");
      // @ts-expect-error attach status
      err.status = 403;
      throw err;
    }

    return session;
  } catch (error) {
    if (error instanceof Error && error.message === "forbidden") {
      const err = new Error("Unauthorized");
      // @ts-expect-error attach status
      err.status = 401;
      throw err;
    }
    throw error;
  }
}

export async function requireAdminEntryAction() {
  try {
    const session = await getUser();

    if (!["ADMIN", "DATA_ENTRY"].includes(session.user.role)) {
      const err = new Error("Forbidden");
      // @ts-expect-error attach status
      err.status = 403;
      throw err;
    }

    return session;
  } catch (error) {
    if (error instanceof Error && error.message === "forbidden") {
      const err = new Error("Unauthorized");
      // @ts-expect-error attach status
      err.status = 401;
      throw err;
    }
    throw error;
  }
}
