"use client";
import { useInView } from "react-intersection-observer";
import { useState, useEffect } from "react";

interface Props {
  children: React.ReactNode;
  threshold?: number;
  rootMargin?: string;
  skeleton?: React.ReactNode;
}

export default function LazySection({
  children,
  threshold = 0.2,
  rootMargin = "100px",
  skeleton,
}: Props) {
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold,
    rootMargin,
  });

  const [shouldRender, setShouldRender] = useState(false);

  useEffect(() => {
    if (inView) {
      setShouldRender(true);
    }
  }, [inView]);

  return <div ref={ref}>{shouldRender ? children : skeleton || null}</div>;
}
