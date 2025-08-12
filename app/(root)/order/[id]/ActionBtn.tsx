"use client";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { useTransition } from "react";

function Actionbtn({
  id,
  title,
  action,
}: {
  id: string;
  title: string;
  action: (id: string) => Promise<{ success: boolean; message: string }>;
}) {
  const [isPending, startTransition] = useTransition();
  const { toast } = useToast();

  function handleAction() {
    startTransition(async () => {
      const res = await action(id);
      toast({
        variant: res.success ? "default" : "destructive",
        description: res.message,
      });
    });
  }
  return (
    <Button type="button" disabled={isPending} onClick={handleAction}>
      {isPending ? "....جاري المعالجة" : title}
    </Button>
  );
}

export default Actionbtn;
