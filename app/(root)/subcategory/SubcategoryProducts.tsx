"use client";

import { useSubCategoryProducts } from "@/hooks/subcategory-hooks";
import { SortBy } from "@/components/SortBy";
import ProductCard from "@/components/ui/shared/Product/ProductCard";
import { ProductCardsSkeleton } from "@/components/ui/shared/Skeletons/ProductCardsSkeleton";
import { Product } from "@/types";
import PaginationComponent from "@/components/Pagination";

export function SubCategoryProducts() {
  const {
    data: products,
    totalCount,
    isLoading,
    error,
  } = useSubCategoryProducts();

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
    <section className="space-y-4 p-3">
      <SortBy />

      <div className="grid grid-cols-2 lg:grid-cols-3 gap-6">
        {products && products.length > 0 ? (
          products.map((product: Product) => (
            <ProductCard key={product.id} product={product} />
          ))
        ) : (
          <div className="col-span-full text-center text-muted-foreground pt-10">
            لا توجد منتجات مطابقة للتصفية المختارة
          </div>
        )}
      </div>
      <PaginationComponent count={totalCount} className="p-14" />
    </section>
  );
}
