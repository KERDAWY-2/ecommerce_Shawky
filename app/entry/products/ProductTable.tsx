"use client";

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import Link from "next/link";
import Image from "next/image";
import { formatCurrency } from "@/lib/utils";
import ArabicPagination from "@/components/Pagination";
import { Product } from "@/types";
import { useSearchParams } from "next/navigation";

export default function ProductsTable({
  products,
  productsCount,
}: {
  products: Product[];
  productsCount: number;
}) {
  const searchParams = useSearchParams(); // read-only [web:21]

  const isFiltered = Boolean(searchParams.get("subcategoryId"));

  if (!products || products.length === 0) {
    return (
      <div className="text-center py-8 text-muted-foreground">
        {isFiltered
          ? "No products for this subcategory."
          : "No products to display."}
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead className="text-right">الصورة</TableHead>
            <TableHead className="text-right">الاسم</TableHead>
            <TableHead className="text-right">SKU</TableHead>
            <TableHead className="text-right">السعر</TableHead>
            <TableHead className="text-right">المخزون</TableHead>
            <TableHead className="text-right">الحالة</TableHead>
            <TableHead className="text-right">إجراءات</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {products.map((product) => {
            const imgs = Array.isArray(product?.images) ? product.images : [];
            const firstImg = imgs?.[0] as string | undefined;
            const hasImage = (imgs?.length ?? 0) > 0;

            return (
              <TableRow key={product.id}>
                <TableCell>
                  {hasImage ? (
                    <Image
                      src={firstImg!}
                      alt={product.name}
                      className="rounded-md object-cover"
                      width={50}
                      height={50}
                    />
                  ) : (
                    <div className="w-[50px] h-[50px] bg-gray-200 rounded-md flex items-center justify-center">
                      <span className="text-xs text-muted-foreground">
                        بدون صورة
                      </span>
                    </div>
                  )}
                </TableCell>

                <TableCell className="font-medium">
                  <div>
                    <div className="font-semibold">{product.name}</div>
                    <div className="text-sm text-muted-foreground line-clamp-1">
                      {product.shortDesc ?? ""}
                    </div>
                  </div>
                </TableCell>

                <TableCell>
                  <code className="bg-gray-100 px-2 py-1 rounded text-sm">
                    {product.sku}
                  </code>
                </TableCell>

                <TableCell>
                  <div>
                    {product?.salePrice && product.discount != 0 ? (
                      <div>
                        <div className="font-semibold text-green-600">
                          {formatCurrency(Number(product.salePrice))}
                        </div>
                        <div className="text-sm line-through text-muted-foreground">
                          {formatCurrency(
                            Number(product.price ?? product.salePrice)
                          )}
                        </div>
                      </div>
                    ) : (
                      <div className="font-semibold">
                        {formatCurrency(Number(product.price ?? 0))}
                      </div>
                    )}
                  </div>
                </TableCell>

                <TableCell>
                  <Badge
                    variant={
                      (product?.stock ?? 0) > 0 ? "default" : "destructive"
                    }
                  >
                    {product?.stock ?? 0}
                  </Badge>
                </TableCell>

                <TableCell>
                  <div className="flex flex-col space-y-1">
                    {(product?.stock ?? 0) === 0 && (
                      <Badge variant="destructive" className="text-xs">
                        نفدت الكمية
                      </Badge>
                    )}
                    {product?.isTodayOffer && (
                      <Badge variant="default" className="text-xs">
                        عرض اليوم
                      </Badge>
                    )}
                    {product?.salePrice && product.discount != 0 && (
                      <Badge variant="secondary" className="text-xs">
                        تخفيض
                      </Badge>
                    )}
                  </div>
                </TableCell>

                <TableCell>
                  <div className="flex space-x-2">
                    <Link href={`/entry/products/edit/${product.id}`}>
                      <Button size="sm" variant="outline">
                        تعديل
                      </Button>
                    </Link>
                    <Link href={`/product/${product.slug}`}>
                      <Button size="sm" variant="ghost">
                        عرض
                      </Button>
                    </Link>
                  </div>
                </TableCell>
              </TableRow>
            );
          })}
        </TableBody>
      </Table>

      <ArabicPagination count={productsCount} />
    </div>
  );
}
