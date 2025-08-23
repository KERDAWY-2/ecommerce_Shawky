/* eslint-disable @typescript-eslint/no-explicit-any */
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
  } catch (error: any) {
    if (isRedirectError(error)) {
      throw error;
    }

    return {
      success: false,
      message: error.message || "بيانات تسجيل الدخول غير صحيحة",
    };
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

    // 2. Hash the password
    const passwordHash = hashSync(password, 10);

    // 3. Create the user record (let database handle uniqueness)
    await prisma.user.create({
      data: {
        name,
        phoneNumber,
        password: passwordHash,
      },
    });

    // 4. Sign in the user automatically
    await signIn("credentials", {
      phoneNumber,
      password,
    });

    return { success: true, message: "تم تسجيل الدخول بنجاح" };
  } catch (error: any) {
    // Handle redirect from signIn
    if (isRedirectError(error)) {
      throw error;
    }

    // Handle Prisma unique constraint violation (P2002)
    if (error.code === "P2002") {
      return {
        success: false,
        message: "يوجد مستخدم مسجّل بالفعل بهذا الرقم",
      };
    }

    // Handle validation errors
    if (error.name === "ZodError") {
      return {
        success: false,
        message: "البيانات المدخلة غير صحيحة",
      };
    }

    // Handle other errors
    return {
      success: false,
      message: error.message || "حدث خطأ غير متوقع",
    };
  }
}
