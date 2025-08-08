"use client";

import { LogOut, Loader2 } from "lucide-react";
import { Button } from "../../button";
import { useFormStatus } from "react-dom";

function LogOutBtn() {
  const { pending } = useFormStatus();

  return (
    <Button
      variant="outline"
      className="w-1 justify-center p-6 h-auto"
      disabled={pending}
    >
      <div className="flex flex-col items-center gap-2">
        {pending ? (
          <Loader2 className="h-6 w-6 animate-spin" />
        ) : (
          <LogOut className="h-6 w-6" />
        )}
        <p className="text-md font-medium flex flex-col">
          <span>تسجيل</span> <span>خروج</span>
        </p>
      </div>
    </Button>
  );
}

export default LogOutBtn;
