"use client";

import ProductCard from "@/components/ui/shared/Product/ProductCard";
import { ProductCardsSkeleton } from "@/components/ui/shared/Skeletons/ProductCardsSkeleton";
import { Product } from "@/types";
import PaginationComponent from "@/components/Pagination";
import { useGetBrandProducts } from "@/hooks/brands-hooks";

export function BrandProducts() {
  const {
    data: products,
    totalCount,
    isLoading,
    error,
  } = useGetBrandProducts();

  if (isLoading) {
    return <ProductCardsSkeleton num={12} />;
  }

  if (error) {
    return (
      <div className="text-center text-muted-foreground pt-10">
        Error loading products: {error.message}
      </div>
    );
  }

  return (
    <section className="space-y-4">
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
        {products && products.length > 0 ? (
          products.map((product: Product) => (
            <ProductCard key={product.id} product={product} />
          ))
        ) : (
          <div className="col-span-full text-center text-muted-foreground pt-10">
            لا توجد منتجات
          </div>
        )}
      </div>
      <PaginationComponent count={totalCount} className="p-14" />
    </section>
  );
}
