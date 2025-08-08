import { LogIn } from "lucide-react";
import { Button } from "../../button";
import { auth } from "@/auth";
import { signOutUser } from "@/lib/actions/authentication";
import Link from "next/link";
import LogOutBtn from "./logOutBtn";

async function AuthButton() {
  const session = await auth();
  if (session) {
    return (
      <form action={signOutUser}>
        <LogOutBtn />
      </form>
    );
  }

  return (
    <>
      <Button variant="outline" className="w-1 justify-center p-6 h-auto">
        <div className="flex flex-col items-center gap-2">
          <LogIn className="h-6 w-6" />
          <Link href="/sign-in" className="text-md font-medium flex flex-col">
            <span>تسجيل</span> <span>دخول</span>{" "}
          </Link>
        </div>
      </Button>
    </>
  );
}

export default AuthButton;
