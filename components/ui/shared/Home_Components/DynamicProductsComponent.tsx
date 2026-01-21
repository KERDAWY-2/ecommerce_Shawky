"use client";
import { useQuery } from "@tanstack/react-query";
import { Product, SubCategory } from "@/types";
import ProductCard from "../Product/ProductCard";
import ProductCarousel from "../Product/ProductCarousel";
import SubcategoryCard from "../Subcategory/SubcategoryCard";
import SubcategoryCarousel from "../Subcategory/SubcategoryCarousel";
import { ProductCardsSkeleton } from "../Skeletons/ProductCardsSkeleton";

type RenderType = "carousel" | "cards";
type ContentType = "products" | "subcategories";

interface DynamicComponentProps<T> {
  fetchFunction: (slug?: string) => Promise<T[]>;
  renderType?: RenderType;
  contentType: ContentType;
  slug?: string;
  queryKey: string; // Unique key for caching
}

function DynamicComponent<T>({
  fetchFunction,
  renderType = "carousel",
  contentType,
  queryKey,
  slug,
}: DynamicComponentProps<T>) {
  const {
    data: items,
    isLoading,
    error,
  } = useQuery({
    queryKey: [queryKey, slug, contentType],
    queryFn: () => fetchFunction(slug),
    staleTime: 60 * 60 * 1000, // Cache for 1 hour
  });

  if (isLoading) return <ProductCardsSkeleton />;
  if (error) return <div>Error loading data: {error.message}</div>;
  if (!items) return null;

  const renderCardComponent = (item: T) => {
    if (contentType === "products") {
      return <ProductCard product={item as Product} />;
    } else if (contentType === "subcategories") {
      return <SubcategoryCard subcategory={item as SubCategory} />;
    }
    return null;
  };

  if (renderType === "cards") {
    return (
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4 md:gap-6">
        {items.map((item: T, index: number) => (
          <div key={index}>{renderCardComponent(item)}</div>
        ))}
      </div>
    );
  }

  if (contentType === "products") {
    return <ProductCarousel products={items as Product[]} />;
  }
  return <SubcategoryCarousel subcategories={items as SubCategory[]} />;
}

export default DynamicComponent;
