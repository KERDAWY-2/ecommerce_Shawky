"use client";

import { useEffect, useTransition } from "react";
import { RES_PER_PAGE } from "@/lib/constants";
import { useSearchParams, useRouter } from "next/navigation";
import { Loader2, ChevronRight, ChevronLeft } from "lucide-react";
import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
} from "@/components/ui/pagination";

interface ResultsInfoProps {
  currentPage: number;
  totalCount: number;
  resultsPerPage?: number;
  className?: string;
}

export function ResultsInfo({
  currentPage,
  totalCount,
  resultsPerPage = RES_PER_PAGE,
  className = "",
}: ResultsInfoProps) {
  const startIndex = (currentPage - 1) * resultsPerPage + 1;
  const endIndex = Math.min(currentPage * resultsPerPage, totalCount);

  return (
    <p className={`text-sm text-gray-600 ${className}`}>
      عرض <span className="font-bold text-primary">{startIndex}</span> –{" "}
      <span className="font-bold text-primary">{endIndex}</span> من{" "}
      <span className="font-bold text-primary">{totalCount}</span> نتيجة
    </p>
  );
}

interface PaginationProps {
  count: number;
  className?: string;
}

export default function ArabicPagination({
  count,
  className = "",
}: PaginationProps) {
  const searchParams = useSearchParams();
  const router = useRouter();

  const currentPage = searchParams?.get("page")
    ? Number(searchParams?.get("page"))
    : 1;

  const pageCount = Math.ceil(count / RES_PER_PAGE);
  const [isPending, startTransition] = useTransition();

  useEffect(() => {
    if (currentPage < 1 || currentPage > pageCount) {
      const params = new URLSearchParams(searchParams?.toString());
      params.set("page", "1");
      router.replace(`?${params.toString()}`);
    }
  }, [currentPage, pageCount, router, searchParams]);

  if (pageCount <= 1) return null;

  const goToPage = (page: number) => {
    const params = new URLSearchParams(searchParams?.toString());
    params.set("page", page.toString());
    startTransition(() => {
      router.push(`?${params.toString()}`);
    });
  };

  const generatePageNumbers = () => {
    const pages: (number | "ellipsis")[] = [];

    if (pageCount <= 3) {
      return Array.from({ length: pageCount }, (_, i) => i + 1);
    }

    pages.push(1);

    if (currentPage <= 3) {
      pages.push(2, 3);
      if (pageCount > 4) pages.push("ellipsis");
    } else if (currentPage >= pageCount - 2) {
      if (pageCount > 4) pages.push("ellipsis");
      pages.push(pageCount - 2, pageCount - 1);
    } else {
      pages.push("ellipsis");
      pages.push(currentPage - 1, currentPage, currentPage + 1);
      pages.push("ellipsis");
    }

    if (!pages.includes(pageCount)) {
      pages.push(pageCount);
    }

    return pages;
  };

  const pageNumbers = generatePageNumbers();

  const prevDisabled = currentPage === 1 || isPending;
  const nextDisabled = currentPage === pageCount || isPending;

  return (
    <div className={`mt-8 mb-6 ${className}`} dir="rtl">
      <Pagination>
        <PaginationContent className="flex items-center justify-center gap-2 sm:gap-3 flex-wrap">
          {/* Previous button */}
          <PaginationItem>
            <button
              onClick={() => goToPage(currentPage - 1)}
              disabled={prevDisabled}
              aria-label="الصفحة السابقة"
              className="
                flex items-center gap-2
                h-11 px-4 sm:px-5
                text-base font-semibold rounded-xl
                bg-primary text-primary-foreground
                hover:bg-primary/90 hover:shadow-md
                disabled:opacity-40 disabled:cursor-not-allowed
                transition-all duration-200
                whitespace-nowrap
              "
            >
              {isPending && currentPage > 1 ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : (
                <ChevronRight className="w-4 h-4" />
              )}
              <span className="hidden sm:inline">السابق</span>
            </button>
          </PaginationItem>

          {/* Mobile: compact pill */}
          <div className="flex sm:hidden items-center">
            <span className="h-11 px-5 flex items-center text-base font-semibold text-primary bg-primary/10 rounded-xl">
              {currentPage} / {pageCount}
            </span>
          </div>

          {/* Desktop: numbered buttons */}
          <div className="hidden sm:flex items-center gap-1.5">
            {pageNumbers.map((pageNum, index) => (
              <PaginationItem key={index}>
                {pageNum === "ellipsis" ? (
                  <PaginationEllipsis className="w-11 h-11 text-primary/50" />
                ) : (
                  <button
                    onClick={() => goToPage(pageNum as number)}
                    disabled={isPending || currentPage === pageNum}
                    className={`
                      w-11 h-11 text-base font-semibold rounded-xl
                      flex items-center justify-center
                      transition-all duration-200
                      ${
                        currentPage === pageNum
                          ? "bg-primary text-primary-foreground shadow-md cursor-default"
                          : "bg-white border border-slate-200 text-slate-700 hover:bg-primary hover:text-primary-foreground hover:border-primary hover:shadow-sm"
                      }
                      ${isPending && currentPage !== pageNum ? "opacity-40 cursor-not-allowed" : ""}
                    `}
                  >
                    {isPending && currentPage === pageNum ? (
                      <Loader2 className="w-4 h-4 animate-spin" />
                    ) : (
                      pageNum
                    )}
                  </button>
                )}
              </PaginationItem>
            ))}
          </div>

          {/* Next button */}
          <PaginationItem>
            <button
              onClick={() => goToPage(currentPage + 1)}
              disabled={nextDisabled}
              aria-label="الصفحة التالية"
              className="
                flex items-center gap-2
                h-11 px-4 sm:px-5
                text-base font-semibold rounded-xl
                bg-primary text-primary-foreground
                hover:bg-primary/90 hover:shadow-md
                disabled:opacity-40 disabled:cursor-not-allowed
                transition-all duration-200
                whitespace-nowrap
              "
            >
              <span className="hidden sm:inline">التالي</span>
              {isPending && currentPage < pageCount ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : (
                <ChevronLeft className="w-4 h-4" />
              )}
            </button>
          </PaginationItem>
        </PaginationContent>
      </Pagination>
    </div>
  );
}
