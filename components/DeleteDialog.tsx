"use client";

import { useToast } from "@/hooks/use-toast";
import { useState, useTransition } from "react";
import {
  AlertDialog,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "./ui/alert-dialog";
import { Button } from "./ui/button";
import { Loader2, Trash2 } from "lucide-react";
import { DropdownMenuItem } from "./ui/dropdown-menu";

function DeleteDialog({
  id,
  action,
  asDropdownItem = false,
}: {
  id: string;
  action: (id: string) => Promise<{ success: boolean; message: string }>;
  asDropdownItem?: boolean;
}) {
  const [open, setOpen] = useState(false);
  const [isPending, startTransition] = useTransition();
  const { toast } = useToast();

  function handleDelete() {
    startTransition(async () => {
      const res = await action(id);
      if (!res.success) {
        toast({
          variant: "destructive",
          description: res.message,
        });
      } else {
        setOpen(false);
        toast({
          variant: "default",
          description: res.message,
        });
      }
    });
  }

  return (
    <AlertDialog open={open} onOpenChange={setOpen}>
      <AlertDialogTrigger asChild>
        {asDropdownItem ? (
          <DropdownMenuItem onSelect={(e) => e.preventDefault()}>
            <Trash2 className="w-4 h-4" />
            <span onClick={() => setOpen(true)}>حذف الطلب</span>
          </DropdownMenuItem>
        ) : (
          <Button size="sm" variant="destructive" className="mr-2">
            حذف
          </Button>
        )}
      </AlertDialogTrigger>
      <AlertDialogContent dir="rtl">
        <AlertDialogHeader>
          <AlertDialogTitle className="text-right">
            هل أنت متأكد؟
          </AlertDialogTitle>
          <AlertDialogDescription className="text-right">
            لا يمكن التراجع عن هذا الإجراء
          </AlertDialogDescription>
        </AlertDialogHeader>

        <AlertDialogFooter className="flex-row-reverse">
          <AlertDialogCancel>إلغاء</AlertDialogCancel>
          <Button
            size="sm"
            disabled={isPending}
            variant="destructive"
            className="mr-2"
            onClick={handleDelete}
          >
            {isPending ? <Loader2 className="w-4 h-4 animate-spin" /> : "حذف"}
          </Button>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}

export default DeleteDialog;
