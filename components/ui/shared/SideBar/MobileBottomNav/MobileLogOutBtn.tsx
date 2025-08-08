"use client";
import { Loader2, LogOut } from "lucide-react";
import { useFormStatus } from "react-dom";

export default function MobileLogOutBtn() {
  const { pending } = useFormStatus();

  return (
    <button
      type="submit"
      className="flex flex-col items-center gap-1 p-2 hover:bg-primary hover:text-white transition-colors  disabled:opacity-50"
      disabled={pending}
    >
      {pending ? (
        <Loader2 className="h-8 w-8 animate-spin" />
      ) : (
        <LogOut className="h-8 w-8" />
      )}
      <span className="text-sm font-medium leading-tight">
        <span className="block">تسجيل</span>
        <span className="block">خروج</span>
      </span>
    </button>
  );
}
