"use client";

import { useTransition } from "react";
import { useRouter, useSearchParams, usePathname } from "next/navigation";
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from "@/components/ui/select";
import { Loader2 } from "lucide-react";

const sortOptions = [
  { label: "الترتيب الأبجدي", value: "alphabetical" },
  { label: "السعر الأقل", value: "lowest" },
  { label: "السعر الأعلى", value: "highest" },
  { label: "الأحدث أولًا", value: "newest" },
  { label: "الأقدم أولًا", value: "oldest" },
];

export function SortBy() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const pathname = usePathname();

  const currentSort = searchParams.get("sort") || "newest";
  const [isPending, startTransition] = useTransition();

  const handleChange = (value: string) => {
    startTransition(() => {
      const params = new URLSearchParams(searchParams.toString());
      params.set("sort", value);
      // params.set("page", "1"); // Reset to page 1 when sorting
      router.replace(`${pathname}?${params.toString()}`);
    });
  };

  return (
    <div className="flex justify-end">
      <Select
        onValueChange={handleChange}
        defaultValue={currentSort}
        disabled={isPending}
      >
        <SelectTrigger className="w-[220px]">
          <SelectValue placeholder="Sort by" />
        </SelectTrigger>
        <SelectContent>
          {sortOptions.map((option) => (
            <SelectItem key={option.value} value={option.value}>
              <span className="flex gap-1 items-center">
                {isPending && <Loader2 className="w-4 h-4 animate-spin" />}
                {option.label}
              </span>
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  );
}
