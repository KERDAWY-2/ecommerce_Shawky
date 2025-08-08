"use client";
import { SubCategory } from "@/types";
import Carousel from "@/components/Carousel";
import SubcategoryCard from "./SubcategoryCard";

interface SubcategoryCarouselProps {
  subcategories: SubCategory[];
}

export default function SubcategoryCarousel({
  subcategories,
}: SubcategoryCarouselProps) {
  return (
    <Carousel
      items={subcategories}
      renderCard={(product: SubCategory) => (
        <SubcategoryCard subcategory={product} />
      )}
    />
  );
}
