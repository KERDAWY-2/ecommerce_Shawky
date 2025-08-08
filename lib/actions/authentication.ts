"use server";

import { signIn, signOut } from "@/auth";
import { signUpSchema } from "../validators";
import { hashSync } from "bcrypt-ts-edge";
import { prisma } from "@/db/prisma";
import { isRedirectError } from "next/dist/client/components/redirect-error";

export async function signInCredentials(data: {
  phoneNumber: string;
  password: string;
}) {
  try {
    await signIn("credentials", {
      phoneNumber: data.phoneNumber,
      password: data.password,
    });

    return { success: true, message: "تم تسجيل الدخول" };
  } catch (error) {
    if (isRedirectError(error)) {
      throw error;
    }

    return { success: false, message: "بيانات تسجيل الدخول غير صحيحة" };
  }
}

export async function signOutUser() {
  await signOut({
    redirectTo: "/",
  });
}

export async function signUpUser(data: {
  phoneNumber: string;
  password: string;
  name: string;
  confirmPassword: string;
}) {
  try {
    // 1. Validate and parse input
    const { phoneNumber, password, name } = await signUpSchema.parseAsync(data);

    // 2. Check for existing user
    const existing = await prisma.user.findUnique({ where: { phoneNumber } });
    if (existing) {
      throw new Error("A user with that phone number already exists");
    }

    // 3. Hash the password
    const passwordHash = hashSync(password, 10);

    // 4. Create the user record
    await prisma.user.create({
      data: {
        name,
        phoneNumber,
        password: passwordHash,
      },
    });

    //5. Sign in the user automatically
    await signIn("credentials", {
      phoneNumber,
      password,
    });

    return { success: true, message: "تم تسجيل الدخول" };
  } catch (error) {
    if (isRedirectError(error)) {
      throw error;
    }
    return { success: true, message: "حدث خطأ غير متوقع" };
  }
}
