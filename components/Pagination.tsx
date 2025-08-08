"use client";

import { useEffect, useTransition } from "react";
import { RES_PER_PAGE } from "@/lib/constants";
import { useSearchParams, useRouter } from "next/navigation";
import { Loader2 } from "lucide-react";
import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
} from "@/components/ui/pagination";

// Separate component for displaying results information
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
  // Calculate start and end indices for current page
  const startIndex = (currentPage - 1) * resultsPerPage + 1;
  const endIndex = Math.min(currentPage * resultsPerPage, totalCount);

  return (
    <p className={`text-base text-gray-700 font-medium ${className}`}>
      عرض <span className="font-bold text-primary">{startIndex}</span> إلى{" "}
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

  // Get current page from URL params, default to 1 if not present or invalid
  const currentPage = searchParams?.get("page")
    ? Number(searchParams?.get("page"))
    : 1;

  // Calculate total number of pages based on total count and results per page
  const pageCount = Math.ceil(count / RES_PER_PAGE);

  // Use transition for smooth navigation without blocking UI
  const [isPending, startTransition] = useTransition();

  // Validate current page and redirect to page 1 if invalid
  useEffect(() => {
    if (currentPage < 1 || currentPage > pageCount) {
      const params = new URLSearchParams(searchParams?.toString());
      params.set("page", "1");
      router.replace(`?${params.toString()}`);
    }
  }, [currentPage, pageCount, router, searchParams]);

  // CASE 1: If only one page or no results, don't render pagination at all
  if (pageCount <= 1) return null;

  // Function to navigate to a specific page while preserving other URL params
  const goToPage = (page: number) => {
    // Create new URLSearchParams from existing ones to preserve all other params
    const params = new URLSearchParams(searchParams?.toString());
    params.set("page", page.toString());

    // Use transition for smooth navigation
    startTransition(() => {
      router.push(`?${params.toString()}`);
    });
  };

  // Function to generate page numbers to display based on current page and total pages
  const generatePageNumbers = () => {
    const pages: (number | "ellipsis")[] = [];

    // CASE 2: Two pages - show both pages (1, 2)
    if (pageCount === 2) {
      return [1, 2];
    }

    // CASE 3: Three pages - show all three pages (1, 2, 3)
    if (pageCount === 3) {
      return [1, 2, 3];
    }

    // CASE 4: More than 3 pages - implement smart pagination logic
    if (pageCount > 3) {
      // Always show first page
      pages.push(1);

      // Logic for showing middle pages and ellipsis
      if (currentPage <= 3) {
        // If current page is near the beginning (1, 2, or 3)
        // Show: 1, 2, 3, ..., last
        pages.push(2, 3);
        if (pageCount > 4) {
          pages.push("ellipsis");
        }
      } else if (currentPage >= pageCount - 2) {
        // If current page is near the end
        // Show: 1, ..., n-2, n-1, n
        if (pageCount > 4) {
          pages.push("ellipsis");
        }
        pages.push(pageCount - 2, pageCount - 1);
      } else {
        // If current page is in the middle
        // Show: 1, ..., current-1, current, current+1, ..., last
        pages.push("ellipsis");
        pages.push(currentPage - 1, currentPage, currentPage + 1);
        pages.push("ellipsis");
      }

      // Always show last page (if not already included)
      if (!pages.includes(pageCount)) {
        pages.push(pageCount);
      }
    }

    return pages;
  };

  const pageNumbers = generatePageNumbers();

  return (
    <div className={`mt-8 mb-6 px-4 ${className}`}>
      {/* Pagination component using shadcn/ui with Arabic styling */}
      <Pagination className="justify-center">
        <PaginationContent className="gap-4">
          {/* Previous button - Arabic: السابق */}
          <PaginationItem>
            <button
              onClick={() => goToPage(currentPage - 1)}
              disabled={currentPage === 1 || isPending}
              className={`
                px-6 py-3 text-base font-semibold bg-primary text-primary-foreground 
                hover:bg-primary/90 hover:shadow-lg hover:scale-105 
                disabled:opacity-40 disabled:cursor-not-allowed 
                transition-all duration-300 rounded-lg border-[1px] 
                flex items-center gap-2 min-w-[100px] justify-center
              `}
            >
              {/* Show loading spinner during navigation */}
              {isPending && currentPage > 1 ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  السابق
                </>
              ) : (
                "السابق"
              )}
            </button>
          </PaginationItem>

          {/* Render page numbers based on the cases */}
          {pageNumbers.map((pageNum, index) => (
            <PaginationItem key={index}>
              {pageNum === "ellipsis" ? (
                // Show ellipsis for gaps in page numbers
                <PaginationEllipsis className="mx-3 text-lg text-primary font-semibold" />
              ) : (
                // Show clickable page number - Custom button instead of PaginationLink
                <button
                  onClick={() => goToPage(pageNum)}
                  disabled={isPending || currentPage === pageNum}
                  className={`
                    px-4 py-3 text-base font-semibold rounded-lg transition-all duration-300
                    min-w-[50px] min-h-[50px] flex items-center justify-center
                    ${
                      currentPage === pageNum
                        ? "bg-primary text-primary-foreground shadow-lg disabled:bg-primary disabled:text-primary-foreground disabled:opacity-100 disabled:cursor-not-allowed"
                        : "bg-white text-primary hover:bg-primary hover:text-primary-foreground hover:scale-105 hover:shadow-md enabled:cursor-pointer"
                    }
                    ${
                      isPending && currentPage !== pageNum
                        ? "disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:scale-100 disabled:hover:shadow-none"
                        : ""
                    }
                  `}
                >
                  {/* Show loading spinner for the current page being navigated to */}
                  {isPending && currentPage === pageNum ? (
                    <Loader2 className="w-4 h-4 animate-spin" />
                  ) : (
                    pageNum
                  )}
                </button>
              )}
            </PaginationItem>
          ))}

          {/* Next button - Arabic: التالي */}
          <PaginationItem>
            <button
              onClick={() => goToPage(currentPage + 1)}
              disabled={currentPage === pageCount || isPending}
              className={`
                px-6 py-3 text-base font-semibold bg-primary text-primary-foreground 
                hover:bg-primary/90 hover:shadow-lg hover:scale-105 
                disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:scale-100
                transition-all duration-300 rounded-lg 
                flex items-center gap-2 min-w-[100px] justify-center
              `}
            >
              {/* Show loading spinner during navigation */}
              {isPending && currentPage < pageCount ? (
                <>
                  التالي
                  <Loader2 className="w-4 h-4 animate-spin" />
                </>
              ) : (
                "التالي"
              )}
            </button>
          </PaginationItem>
        </PaginationContent>
      </Pagination>
    </div>
  );
}
