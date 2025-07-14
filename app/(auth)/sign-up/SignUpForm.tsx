/* eslint-disable @typescript-eslint/no-explicit-any */

"use client";

import { useForm, type SubmitHandler } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import Link from "next/link";
import { signUpSchema } from "@/lib/validators";
import { z } from "zod";
import { signUpUser } from "@/lib/actions/authentication";

type SignUpFormData = z.infer<typeof signUpSchema>;

export default function SignUpForm() {
  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<SignUpFormData>({
    resolver: zodResolver(signUpSchema),
  });

  const onSubmit: SubmitHandler<SignUpFormData> = async (data) => {
    try {
      await signUpUser(data);
    } catch (err: any) {
      setError("root", {
        type: "manual",
        message: err.message || "حدث خطأ غير متوقع",
      });
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} dir="rtl">
      <div className="space-y-6">
        {/* Name */}
        <div>
          <Label htmlFor="name">الاسم</Label>
          <Input
            id="name"
            {...register("name")}
            disabled={isSubmitting}
            placeholder="أدخل اسمك الكامل"
          />
          {errors.name && (
            <p className="text-sm text-red-500 mt-1">{errors.name.message}</p>
          )}
        </div>

        {/* Phone Number */}
        <div>
          <Label htmlFor="phoneNumber">رقم الهاتف</Label>
          <Input
            id="phoneNumber"
            type="tel"
            {...register("phoneNumber")}
            disabled={isSubmitting}
            placeholder="مثال: +201234567890"
          />
          {errors.phoneNumber && (
            <p className="text-sm text-red-500 mt-1">
              {errors.phoneNumber.message}
            </p>
          )}
        </div>

        {/* Password */}
        <div>
          <Label htmlFor="password">كلمة المرور</Label>
          <Input
            id="password"
            type="password"
            {...register("password")}
            disabled={isSubmitting}
            placeholder="أدخل كلمة المرور"
          />
          {errors.password && (
            <p className="text-sm text-red-500 mt-1">
              {errors.password.message}
            </p>
          )}
        </div>

        {/* Confirm Password */}
        <div>
          <Label htmlFor="confirmPassword">تأكيد كلمة المرور</Label>
          <Input
            id="confirmPassword"
            type="password"
            {...register("confirmPassword")}
            disabled={isSubmitting}
            placeholder="أعد إدخال كلمة المرور"
          />
          {errors.confirmPassword && (
            <p className="text-sm text-red-500 mt-1">
              {errors.confirmPassword.message}
            </p>
          )}
        </div>

        {/* Form‐level error */}
        {errors.root?.type === "manual" && (
          <p className="text-xl text-red-600 mt-6 text-center">
            {errors.root.message}
          </p>
        )}

        {/* Submit */}
        <div>
          <Button type="submit" className="w-full" disabled={isSubmitting}>
            {isSubmitting ? "جاري إنشاء الحساب..." : "إنشاء حساب"}
          </Button>
        </div>

        {/* Sign‐in link */}
        <div className="text-sm text-center text-muted-foreground">
          لديك حساب بالفعل؟{" "}
          <Link href="/sign-in" className="link">
            تسجيل الدخول
          </Link>
        </div>
      </div>
    </form>
  );
}
