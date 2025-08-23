import { auth } from "@/auth";
import { Metadata } from "next";
import { SessionProvider } from "next-auth/react";
import ProfileForm from "./ProfileForm";

export const metadata: Metadata = {
  title: "الملف الشخصي",
};

async function ProfilePage() {
  const session = await auth();

  return (
    <SessionProvider session={session}>
      <div className=" mx-auto space-y-4 text-right p-6 max-w-5xl">
        <h2 className="h2-bold mb-4">الملف الشخصي</h2>
        <ProfileForm />
      </div>
    </SessionProvider>
  );
}

export default ProfilePage;
