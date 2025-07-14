"use client";

import { useState, useEffect } from "react";

interface StarRatingProps {
  maxRating?: number;
  color?: string;
  size?: number;
  onSetRating?: (rating: number) => void;
  initialRating?: number;
  readonly?: boolean;
}

export default function StarRating({
  maxRating = 5,
  color = "#facc15",
  size = 24,
  onSetRating,
  initialRating = 0,
  readonly = false,
}: StarRatingProps) {
  const [rating, setRating] = useState(initialRating);
  const [hoverRating, setHoverRating] = useState(0);

  // Sync internal state with prop changes
  useEffect(() => {
    setRating(initialRating);
  }, [initialRating]);

  const starStyle: React.CSSProperties = {
    width: size,
    height: size,
    cursor: readonly ? "default" : "pointer",
    color,
  };

  const displayRating = readonly ? rating : hoverRating || rating;

  const handleClick = (value: number) => {
    if (readonly) return;
    setRating(value);
    onSetRating?.(value);
  };

  const handleMouseEnter = (value: number) => {
    if (!readonly) setHoverRating(value);
  };

  const handleMouseLeave = () => {
    if (!readonly) setHoverRating(0);
  };

  const renderStar = (i: number) => {
    const fullValue = i + 1;
    const halfValue = i + 0.5;

    const isFull = displayRating >= fullValue;
    const isHalf = displayRating >= halfValue && displayRating < fullValue;

    return (
      <span
        key={i}
        onClick={() => handleClick(fullValue)}
        onMouseEnter={() => handleMouseEnter(fullValue)}
        onMouseLeave={handleMouseLeave}
        style={starStyle}
      >
        {isFull ? <FullStar /> : isHalf ? <HalfStar /> : <EmptyStar />}
      </span>
    );
  };

  return (
    <div className="flex items-center gap-2">
      <div className="flex">
        {Array.from({ length: maxRating }, (_, i) => renderStar(i))}
      </div>
      {!readonly && (hoverRating || rating) > 0 && (
        <span className="text-sm text-muted-foreground">
          {hoverRating || rating}
        </span>
      )}
    </div>
  );
}

function FullStar() {
  return (
    <svg viewBox="0 0 20 20" fill="currentColor" className="w-full h-full">
      <path
        d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 
      3.292a1 1 0 00.95.69h3.462c.969 0 
      1.371 1.24.588 1.81l-2.8 2.034a1 1 0 
      00-.364 1.118l1.07 3.292c.3.921-.755 
      1.688-1.54 1.118l-2.8-2.034a1 1 0 
      00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 
      1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 
      1 0 00.951-.69l1.07-3.292z"
      />
    </svg>
  );
}

function HalfStar() {
  return (
    <svg viewBox="0 0 20 20" className="w-full h-full">
      <defs>
        <clipPath id="half-clip">
          <rect x="0" y="0" width="10" height="20" />
        </clipPath>
      </defs>
      {/* Full star shape as background (unfilled) */}
      <path
        d="M9.049 2.927c.3-.921 1.603-.921 
        1.902 0l1.07 3.292a1 1 0 
        00.95.69h3.462c.969 0 1.371 1.24.588 
        1.81l-2.8 2.034a1 1 0 
        00-.364 1.118l1.07 3.292c.3.921-.755 
        1.688-1.54 1.118l-2.8-2.034a1 1 0 
        00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 
        1 0 00-.364-1.118L2.98 
        8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 
        1 0 00.951-.69l1.07-3.292z"
        fill="none"
        stroke="currentColor"
        strokeWidth="1"
      />
      {/* Half of the star filled */}
      <path
        d="M9.049 2.927c.3-.921 1.603-.921 
        1.902 0l1.07 3.292a1 1 0 
        00.95.69h3.462c.969 0 1.371 1.24.588 
        1.81l-2.8 2.034a1 1 0 
        00-.364 1.118l1.07 3.292c.3.921-.755 
        1.688-1.54 1.118l-2.8-2.034a1 1 0 
        00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 
        1 0 00-.364-1.118L2.98 
        8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 
        1 0 00.951-.69l1.07-3.292z"
        fill="currentColor"
        clipPath="url(#half-clip)"
      />
    </svg>
  );
}

function EmptyStar() {
  return (
    <svg
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      className="w-full h-full"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={2}
        d="M11.049 2.927c.3-.921 1.603-.921 
        1.902 0l1.519 4.674a1 1 0 
        00.95.69h4.915c.969 0 
        1.371 1.24.588 1.81l-3.976 
        2.888a1 1 0 00-.363 
        1.118l1.518 4.674c.3.922-.755 
        1.688-1.538 1.118l-3.976-2.888a1 
        1 0 00-1.176 0l-3.976 
        2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 
        1 0 00-.363-1.118L2.98 
        8.72c-.784-.57-.38-1.81.588-1.81h4.914a1 
        1 0 00.951-.69l1.519-4.674z"
      />
    </svg>
  );
}
