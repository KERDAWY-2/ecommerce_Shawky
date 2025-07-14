"use client";
import Image from "next/image";
import { Button } from "./ui/button";
import { useFormStatus } from "react-dom";
import google from "@/assets/google-logo.png";

function SignInButton() {
  const { pending } = useFormStatus();

  return (
    <Button
      type="submit"
      disabled={pending}
      className="inline-flex items-center font-medium rounded-lg px-6 py-7 transition-colors"
    >
      <span className="flex items-center justify-center bg-transparent rounded-sm mr-3">
        <Image src={google} alt="Google logo" width={48} height={48} />
      </span>
      <span>Continue with Google</span>
    </Button>
  );
}

export default SignInButton;
