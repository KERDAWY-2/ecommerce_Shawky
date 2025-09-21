"use client";

import { useState } from "react";
import { useForm, type SubmitHandler } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import Link from "next/link";
import { signUpSchema } from "@/lib/validators";
import { z } from "zod";
import { signUpUser } from "@/lib/actions/authentication";
import { Eye, EyeOff } from "lucide-react";

type SignUpFormData = z.infer<typeof signUpSchema>;

export default function SignUpForm() {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<SignUpFormData>({
    resolver: zodResolver(signUpSchema),
  });

  const onSubmit: SubmitHandler<SignUpFormData> = async (data) => {
    const res = await signUpUser(data);

    if (!res.success) {
      setError("root", {
        type: "manual",
        message: res.message || "حدث خطأ غير متوقع",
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
          <div className="relative">
            <Input
              id="password"
              type={showPassword ? "text" : "password"}
              {...register("password")}
              disabled={isSubmitting}
              placeholder="أدخل كلمة المرور"
              className="pl-10" /* reserve space for left icon */
            />
            <button
              type="button"
              onClick={() => setShowPassword((v) => !v)}
              className="absolute inset-y-0 left-0 flex items-center px-3 text-muted-foreground hover:text-foreground"
              aria-label={
                showPassword ? "إخفاء كلمة المرور" : "إظهار كلمة المرور"
              }
            >
              {showPassword ? (
                <EyeOff className="h-4 w-4" />
              ) : (
                <Eye className="h-4 w-4" />
              )}
            </button>
          </div>
          {errors.password && (
            <p className="text-sm text-red-500 mt-1">
              {errors.password.message}
            </p>
          )}
        </div>

        {/* Confirm Password */}
        <div>
          <Label htmlFor="confirmPassword">تأكيد كلمة المرور</Label>
          <div className="relative">
            <Input
              id="confirmPassword"
              type={showConfirm ? "text" : "password"}
              {...register("confirmPassword")}
              disabled={isSubmitting}
              placeholder="أعد إدخال كلمة المرور"
              className="pl-10" /* reserve space for left icon */
            />
            <button
              type="button"
              onClick={() => setShowConfirm((v) => !v)}
              className="absolute inset-y-0 left-0 flex items-center px-3 text-muted-foreground hover:text-foreground"
              aria-label={
                showConfirm
                  ? "إخفاء تأكيد كلمة المرور"
                  : "إظهار تأكيد كلمة المرور"
              }
            >
              {showConfirm ? (
                <EyeOff className="h-4 w-4" />
              ) : (
                <Eye className="h-4 w-4" />
              )}
            </button>
          </div>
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
