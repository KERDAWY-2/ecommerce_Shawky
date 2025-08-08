import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { APP_NAME } from "@/lib/constants";
import { auth } from "@/auth";
import { redirect } from "next/navigation";
import SignUpForm from "./SignUpForm";

export const metadata: Metadata = {
  title: "إنشاء حساب",
};

const SignUpPage = async (props: {
  searchParams: Promise<{ callbackUrl: string }>;
}) => {
  const { callbackUrl } = await props.searchParams;

  const session = await auth();

  if (session) {
    return redirect(callbackUrl || "/");
  }

  return (
    <div className="w-full max-w-lg mx-auto" dir="rtl">
      <Card>
        <CardHeader className="space-y-4">
          <Link href="/" className="flex-center mb-5">
            <Image
              src="/images/Shawky_logo.png"
              width={180}
              height={180}
              alt={`${APP_NAME} شعار`}
              priority={true}
            />
          </Link>
          <CardTitle className="text-center">إنشاء حساب جديد</CardTitle>
          <CardDescription className="text-center">
            أدخل معلوماتك أدناه لإنشاء حساب جديد
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <SignUpForm />
        </CardContent>
      </Card>
    </div>
  );
};

export default SignUpPage;
