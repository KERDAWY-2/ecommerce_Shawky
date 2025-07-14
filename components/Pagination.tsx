"use client";

import { useEffect, useTransition } from "react";
import { RES_PER_PAGE } from "@/lib/constants";
import { useSearchParams, useRouter } from "next/navigation";
import { Button } from "./ui/button";
import { Loader2 } from "lucide-react";

interface PaginationProps {
  count: number;
}

export default function Pagination({ count }: PaginationProps) {
  const searchParams = useSearchParams();
  const router = useRouter();

  const currentPage = searchParams.get("page")
    ? Number(searchParams.get("page"))
    : 1;

  const pageCount = Math.ceil(count / RES_PER_PAGE);
  const [isPending, startTransition] = useTransition();

  useEffect(() => {
    if (currentPage < 1 || currentPage > pageCount) {
      const params = new URLSearchParams(searchParams.toString());
      params.set("page", "1");
      router.replace(`?${params.toString()}`);
    }
  }, [currentPage, pageCount, router, searchParams]);

  if (pageCount <= 1) return null;

  const goToPage = (page: number) => {
    const params = new URLSearchParams(searchParams.toString());
    params.set("page", page.toString());

    startTransition(() => {
      router.push(`?${params.toString()}`);
    });
  };

  return (
    <div className="mt-6 flex flex-col items-center gap-4 sm:flex-row sm:justify-between sm:gap-0">
      <p className="text-sm text-gray-600">
        Showing{" "}
        <span className="font-medium">
          {(currentPage - 1) * RES_PER_PAGE + 1}
        </span>{" "}
        to{" "}
        <span className="font-medium">
          {Math.min(currentPage * RES_PER_PAGE, count)}
        </span>{" "}
        of <span className="font-medium">{count}</span> results
      </p>

      <div className="flex gap-2">
        <Button
          size="lg"
          onClick={() => goToPage(currentPage - 1)}
          disabled={currentPage === 1 || isPending}
          variant={currentPage === 1 ? "outline" : "default"}
        >
          {isPending && currentPage !== 1 ? (
            <Loader2 className="w-4 h-4 animate-spin" />
          ) : (
            "Previous"
          )}
        </Button>

        <Button
          size="lg"
          onClick={() => goToPage(currentPage + 1)}
          disabled={currentPage === pageCount || isPending}
          variant={currentPage === pageCount ? "outline" : "default"}
        >
          {isPending && currentPage !== pageCount ? (
            <Loader2 className="w-4 h-4 animate-spin" />
          ) : (
            "Next"
          )}
        </Button>
      </div>
    </div>
  );
}
