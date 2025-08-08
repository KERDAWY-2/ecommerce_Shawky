"use client";

import { Skeleton } from "@/components/ui/skeleton";

export function FilterSkeleton({
  numCategories = 3,
}: {
  numCategories?: number;
}) {
  return (
    <div className="space-y-3 w-full">
      {Array.from({ length: numCategories }).map((_, index) => (
        <div
          key={index}
          className="border border-border rounded-md overflow-hidden"
        >
          {/* Accordion Header (Category Title) */}
          <div className="px-4 py-3 flex justify-between items-center bg-background/80">
            <Skeleton className="h-5 w-1/3" />
            <Skeleton className="h-4 w-4" /> {/* Chevron icon placeholder */}
          </div>
          {/* Accordion Content (Checkboxes) */}
          <div className="px-4 py-3 space-y-2 border-t border-border">
            {Array.from({ length: 4 }).map((_, itemIndex) => (
              <div key={itemIndex} className="flex items-center gap-2">
                <Skeleton className="h-4 w-4 rounded-sm" /> {/* Checkbox */}
                <Skeleton className="h-4 w-1/4" /> {/* Label */}
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
