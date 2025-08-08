"use client";
import { Product } from "@/types";
import ProductCard from "../Product/ProductCard";
import Carousel from "@/components/Carousel";

interface ProductCarouselProps {
  products: Product[];
}

export default function ProductCarousel({ products }: ProductCarouselProps) {
  return (
    <Carousel
      items={products}
      renderCard={(product: Product) => <ProductCard product={product} />}
    />
  );
}
