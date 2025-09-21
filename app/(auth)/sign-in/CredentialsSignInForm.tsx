"use client";

import { useState } from "react";
import { useForm, type SubmitHandler } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Eye, EyeOff } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import Link from "next/link";
import { signInSchema } from "@/lib/validators";
import { signInCredentials } from "@/lib/actions/authentication";

type SignInFormData = z.infer<typeof signInSchema>;

const CredentialsSignInForm = () => {
  const [showPassword, setShowPassword] = useState(false);
  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<SignInFormData>({
    resolver: zodResolver(signInSchema),
  });

  const onSubmit: SubmitHandler<SignInFormData> = async (data) => {
    const res = await signInCredentials(data);
    if (!res.success) {
      setError("root", {
        type: "manual",
        message: res.message,
      });
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} dir="rtl">
      <div className="space-y-6">
        <div>
          <Label htmlFor="phoneNumber">رقم الهاتف</Label>
          <Input
            id="phoneNumber"
            type="tel"
            placeholder="مثال: +201234567890"
            {...register("phoneNumber")}
            disabled={isSubmitting}
          />
          {errors.phoneNumber && (
            <p className="text-sm text-red-500 mt-1">
              {errors.phoneNumber.message}
            </p>
          )}
        </div>

        <div>
          <Label htmlFor="password">كلمة المرور</Label>
          <div className="relative">
            <Input
              id="password"
              type={showPassword ? "text" : "password"}
              placeholder="أدخل كلمة المرور"
              {...register("password")}
              disabled={isSubmitting}
              className="pl-10" // left padding for left-side icon
            />
            <button
              type="button"
              onClick={() => setShowPassword((prev) => !prev)}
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

        {errors.root?.type === "manual" && (
          <p className="text-xl text-red-600 mt-6 text-center">
            {errors.root.message}
          </p>
        )}

        <div>
          <Button type="submit" className="w-full" disabled={isSubmitting}>
            {isSubmitting ? "جاري تسجيل الدخول..." : "تسجيل الدخول"}
          </Button>
        </div>

        <div className="text-sm text-center text-muted-foreground">
          ليس لديك حساب؟{" "}
          <Link href="/sign-up" className="link">
            إنشاء حساب
          </Link>
        </div>
      </div>
    </form>
  );
};

export default CredentialsSignInForm;
