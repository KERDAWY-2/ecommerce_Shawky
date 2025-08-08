/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { useEffect, useState, useCallback, ReactNode } from "react";
import useEmblaCarousel from "embla-carousel-react";

// Dynamically determine how many cards per view based on screen width
const getSlidesPerView = () => {
  if (typeof window === "undefined") return 1;
  const width = window.innerWidth;
  if (width >= 1024) return 3; // Desktop: 3 slides
  if (width >= 768) return 2; // Tablet: 2 slides
  return 1; // Mobile: 1 slide
};

// Debounce utility to limit resize event frequency
const debounce = <T extends (...args: any[]) => any>(
  func: T,
  wait: number
): ((...args: Parameters<T>) => void) & { cancel: () => void } => {
  let timeout: NodeJS.Timeout | null = null;

  const debounced = (...args: Parameters<T>) => {
    if (timeout) clearTimeout(timeout);
    timeout = setTimeout(() => func(...args), wait);
  };

  debounced.cancel = () => {
    if (timeout) clearTimeout(timeout);
    timeout = null;
  };

  return debounced;
};

interface CarouselProps<T> {
  items: T[];
  renderCard: (item: T, index: number) => ReactNode;
  className?: string;
  showNavigation?: boolean;
  showDots?: boolean;
  loop?: boolean;
  direction?: "ltr" | "rtl";
  slidesToScroll?: number;
  visibleItemsLimit?: number; // Optional limit for virtualization simulation
}

export default function Carousel<T>({
  items,
  renderCard,
  className = "",
  showNavigation = false,
  showDots = true,
  loop = true,
  direction = "rtl",
  slidesToScroll = 1,
  visibleItemsLimit = 3, // Default limit for initial render
}: CarouselProps<T>) {
  const [slidesPerView, setSlidesPerView] = useState(getSlidesPerView());
  const [emblaRef, emblaApi] = useEmblaCarousel({
    loop,
    align: "start",
    slidesToScroll,
    direction,
  });
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [scrollSnaps, setScrollSnaps] = useState<number[]>([]);
  const [visibleRange, setVisibleRange] = useState({
    start: 0,
    end: visibleItemsLimit - 1,
  });

  // Handle window resize with debouncing to prevent frequent updates
  useEffect(() => {
    const handleResize = debounce(
      () => setSlidesPerView(getSlidesPerView()),
      200
    );
    window.addEventListener("resize", handleResize);
    return () => {
      window.removeEventListener("resize", handleResize);
      handleResize.cancel(); // Safely cancel any pending timeout
    };
  }, []);

  // Setup Embla callbacks for selection updates
  const onSelect = useCallback(() => {
    if (!emblaApi) return;
    const currentIndex = emblaApi.selectedScrollSnap();
    setSelectedIndex(currentIndex);
    // Update visible range for lazy rendering simulation
    const buffer = slidesPerView * 2; // Pre-render some extra items
    const start = Math.max(0, currentIndex - buffer);
    const end = Math.min(
      items.length - 1,
      currentIndex + buffer + slidesPerView
    );
    setVisibleRange({ start, end });
  }, [emblaApi, slidesPerView, items.length]);

  useEffect(() => {
    if (!emblaApi) return;
    onSelect();
    setScrollSnaps(emblaApi.scrollSnapList());
    emblaApi.on("select", onSelect);
    emblaApi.on("reInit", onSelect); // Handle resize or reInit events

    return () => {
      emblaApi.off("select", onSelect);
      emblaApi.off("reInit", onSelect);
    };
  }, [emblaApi, onSelect]);

  // Navigation functions
  const scrollPrev = useCallback(() => {
    if (emblaApi) emblaApi.scrollPrev();
  }, [emblaApi]);

  const scrollNext = useCallback(() => {
    if (emblaApi) emblaApi.scrollNext();
  }, [emblaApi]);

  const scrollTo = useCallback(
    (index: number) => {
      if (emblaApi) emblaApi.scrollTo(index);
    },
    [emblaApi]
  );

  // Calculate basis class based on slides per view
  const getBasisClass = () => {
    switch (slidesPerView) {
      case 3:
        return "basis-1/3";
      case 2:
        return "basis-1/2";
      default:
        return "basis-full";
    }
  };

  // Don't render if no items
  if (!items || items.length === 0) {
    return null;
  }

  return (
    <div className={`relative w-full ${className}`}>
      <div className="overflow-hidden" ref={emblaRef}>
        <div className="flex -ml-4">
          {items.map((item, index) => (
            <div
              key={index}
              className={`pl-4 ${getBasisClass()} flex-[0_0_auto]`}
              style={{
                // Simulate virtualization by not rendering far-off items fully
                visibility:
                  index >= visibleRange.start && index <= visibleRange.end
                    ? "visible"
                    : "hidden",
              }}
            >
              {/* Only pass to renderCard if within range; otherwise, render minimal placeholder */}
              {index >= visibleRange.start && index <= visibleRange.end ? (
                renderCard(item, index)
              ) : (
                <div className="h-48 bg-gray-100" aria-hidden="true" />
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Navigation Buttons - Show only if items exceed visible slides */}
      {showNavigation && items.length > slidesPerView && (
        <>
          <button
            onClick={scrollPrev}
            className="absolute left-2 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white rounded-full p-2 shadow-lg transition-all duration-200 z-10 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2"
            aria-label="Previous slide"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={2}
              stroke="currentColor"
              className="w-6 h-6"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M15.75 19.5L8.25 12l7.5-7.5"
              />
            </svg>
          </button>
          <button
            onClick={scrollNext}
            className="absolute right-2 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white rounded-full p-2 shadow-lg transition-all duration-200 z-10 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2"
            aria-label="Next slide"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={2}
              stroke="currentColor"
              className="w-6 h-6"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M8.25 4.5l7.5 7.5-7.5 7.5"
              />
            </svg>
          </button>
        </>
      )}

      {/* Dot Navigation - Show only if snaps exceed 1 */}
      {showDots && scrollSnaps.length > 1 && (
        <div className="flex justify-center mt-4 gap-2">
          {scrollSnaps.map((_, index) => (
            <DotButton
              key={index}
              onClick={() => scrollTo(index)}
              selected={index === selectedIndex}
            />
          ))}
        </div>
      )}
    </div>
  );
}

// Dot Button Component
interface DotButtonProps {
  selected?: boolean;
  onClick?: () => void;
}

const DotButton = ({ selected, onClick }: DotButtonProps) => {
  return (
    <button
      onClick={onClick}
      className={`h-3 w-3 rounded-full transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 ${
        selected ? "bg-primary shadow-md w-8" : "bg-gray-300 hover:bg-gray-400"
      }`}
      aria-label={`Go to slide ${selected ? "(current)" : ""}`}
    />
  );
};
