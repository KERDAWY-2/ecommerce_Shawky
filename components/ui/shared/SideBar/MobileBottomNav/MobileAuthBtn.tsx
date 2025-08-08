import { auth } from "@/auth";
import { signOutUser } from "@/lib/actions/authentication";
import { LogIn } from "lucide-react";
import Link from "next/link";
import MobileLogOutBtn from "./MobileLogOutBtn";

export default async function MobileAuthButton() {
  const session = await auth();

  if (session) {
    return (
      <form action={signOutUser} className="h-full">
        <MobileLogOutBtn />
      </form>
    );
  }

  return (
    <Link
      href="/sign-in"
      className="flex flex-col items-center gap-1 hover:bg-primary hover:text-white transition-colors rounded-lg group"
    >
      <LogIn className="h-8 w-8" />
      <span className="text-sm font-medium leading-tight">
        <span className="block">تسجيل</span>
        <span className="block">دخول</span>
      </span>
    </Link>
  );
}
