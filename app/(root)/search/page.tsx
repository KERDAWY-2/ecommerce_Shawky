import PaginationComponent, { ResultsInfo } from "@/components/Pagination";
import ProductCard from "@/components/ui/shared/Product/ProductCard";
import { searchProducts } from "@/lib/actions/product";
import { Product } from "@/types";
import { SearchX } from "lucide-react";

interface SearchPageProps {
  searchParams: Promise<{ q?: string; page?: string }>;
}

export default async function SearchPage({ searchParams }: SearchPageProps) {
  const { q: query = "", page: pageParam } = await searchParams;
  const page = pageParam ? Math.max(1, Number(pageParam)) : 1;

  const { results: products, totalCount } =
    query.length >= 2
      ? await searchProducts(query, page)
      : { results: [], totalCount: 0 };

  return (
    <div className="container mx-auto px-4 py-8" dir="rtl">
      {/* Header */}
      <div className="mb-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
        <h1 className="text-2xl font-bold text-gray-900">
          {query ? (
            <>
              نتائج البحث عن{" "}
              <span className="text-primary">&quot;{query}&quot;</span>
            </>
          ) : (
            "البحث في المنتجات"
          )}
        </h1>

        {totalCount > 0 && (
          <ResultsInfo currentPage={page} totalCount={totalCount} />
        )}
      </div>

      {/* No query */}
      {!query && (
        <div className="flex flex-col items-center justify-center py-20 text-center gap-4">
          <div className="w-16 h-16 rounded-full bg-gray-100 flex items-center justify-center">
            <SearchX className="h-8 w-8 text-gray-400" />
          </div>
          <p className="text-gray-500">أدخل كلمة للبحث عن المنتجات</p>
        </div>
      )}

      {/* No results */}
      {query && products.length === 0 && (
        <div className="flex flex-col items-center justify-center py-20 text-center gap-4">
          <div className="w-16 h-16 rounded-full bg-gray-100 flex items-center justify-center">
            <SearchX className="h-8 w-8 text-gray-400" />
          </div>
          <div>
            <p className="text-lg font-medium text-gray-700">
              لا توجد نتائج لـ &quot;{query}&quot;
            </p>
            <p className="text-sm text-gray-500 mt-1">
              جرب البحث بكلمات مختلفة أو تحقق من الإملاء
            </p>
          </div>
        </div>
      )}

      {/* Results grid */}
      {products.length > 0 && (
        <>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4 md:gap-6">
            {products.map((product: Product) => (
              <ProductCard key={product.slug} product={product} />
            ))}
          </div>

          <PaginationComponent count={totalCount} />
        </>
      )}
    </div>
  );
}
