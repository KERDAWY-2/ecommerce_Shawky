"use client";

import { useTransition } from "react";
import { Plus } from "lucide-react";
import { Button } from "@/components/ui/button";

import { useToast } from "@/hooks/use-toast";
import { useSubCategoryFormContext } from "../SubcategoryContext";
import { addOptionToAttribute } from "@/lib/actions/CreateSubcategory";

export function AddOptionButton({ attributeId }: { attributeId: string }) {
  const [isPending, startTransition] = useTransition();
  const { fetchAttributes } = useSubCategoryFormContext();

  const { toast } = useToast();

  const handleAdd = () => {
    const displayName = prompt("اكتب اسم الخيار الجديد:");

    if (!displayName) return;

    startTransition(async () => {
      const res = await addOptionToAttribute({ attributeId, displayName });

      if (res.success) {
        toast({ description: "تم إضافة الخيار" });
        fetchAttributes(); // refresh attributes from context
      } else {
        toast({
          variant: "destructive",
          title: "فشل الإضافة",
          description: res.message || "حدث خطأ غير متوقع.",
        });
      }
    });
  };

  return (
    <Button
      type="button"
      onClick={handleAdd}
      size="icon"
      variant="ghost"
      className="h-6 w-6 p-0"
      disabled={isPending}
    >
      <Plus className="w-4 h-4" />
    </Button>
  );
}
