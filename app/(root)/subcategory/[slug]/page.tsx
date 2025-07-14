import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

import Image from "next/image";
import { getSubCategoryData } from "@/lib/actions/category";
import { SubCategory } from "@/types";
import { SortBy } from "@/components/SortBy";
import { FilterCheckbox } from "@/components/FilterCheckBox";
import { Accordion } from "@/components/ui/accordion";

export default async function SubCategoryPage({
  params,
  searchParams,
}: {
  params: Promise<{ slug: string }>;
  searchParams?: Promise<Record<string, string>>;
}) {
  const { slug } = await params;
  const resolvedSearchParams = await searchParams;

  const sort = resolvedSearchParams?.sort || "newest";
  const filtersRaw = resolvedSearchParams?.filters;

  const filters: Record<string, string[]> = filtersRaw
    ? JSON.parse(filtersRaw)
    : {};

  const subCategory = (await getSubCategoryData(
    slug,
    sort,
    filters
  )) as SubCategory;

  if (!subCategory) return <div>SubCategory not found</div>;

  return (
    <div className="grid grid-cols-1 md:grid-cols-[250px_1fr] gap-6">
      {/* Filters */}
      <aside className="space-y-4  md:sticky top-4 self-start h-fit">
        <Accordion type="multiple" className="w-full">
          {subCategory.filters.map((filter) => (
            <FilterCheckbox key={filter.attributeId} filter={filter} />
          ))}
        </Accordion>
      </aside>
      {/* Products Section */}
      <section className="space-y-4">
        <SortBy />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {subCategory.products.length > 0 ? (
            subCategory.products.map((product) => {
              const hasDiscount = !!product.discount && !!product.salePrice;

              return (
                <Card key={product.id} className="overflow-hidden">
                  <div className="relative w-full h-48">
                    <Image
                      src={product.images[0] || "/placeholder.jpg"}
                      alt={product.name}
                      fill
                      className="object-cover"
                      sizes="(max-width: 768px) 100vw, 33vw"
                    />
                  </div>
                  <CardHeader>
                    <CardTitle className="text-base line-clamp-2">
                      {product.name}
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-1">
                    {hasDiscount ? (
                      <>
                        <div className="flex items-center gap-2">
                          <span className="line-through text-muted-foreground">
                            {Number(product.price).toFixed(2)} ج.م
                          </span>
                          <span className="text-primary font-semibold">
                            {Number(product.salePrice).toFixed(2)} ج.م
                          </span>
                        </div>
                        <Badge variant="destructive">
                          خصم {Number(product.discount).toFixed(2)} ج.م
                        </Badge>
                      </>
                    ) : (
                      <div className="text-primary font-semibold">
                        {Number(product.price).toFixed(2)} ج.م
                      </div>
                    )}
                  </CardContent>
                </Card>
              );
            })
          ) : (
            <div className="col-span-full text-center text-muted-foreground pt-10">
              لا توجد منتجات مطابقة للتصفية المختارة
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
