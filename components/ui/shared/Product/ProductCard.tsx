"use client";
import Image from "next/image";
import Link from "next/link";
import { Badge } from "../../badge";
import { Card, CardContent, CardTitle } from "../../card";
import { Product } from "@/types";
import ProductDialog from "./ProductModal";
import { formatCurrency } from "@/lib/utils";

interface ProductCardProps {
  product: Product;
  className?: string;
}

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  className = "",
}) => {
  const hasDiscount =
    !!product.discount && !!product.salePrice && product.discount != 0;

  const primaryImage = Array.isArray(product.images)
    ? (product.images[0] as string) || "/placeholder.jpg"
    : "/placeholder.jpg";

  return (
    <div className="relative">
      <ProductDialog slug={product.slug} />

      <Link href={`/product/${product.slug}`} prefetch={false}>
        <Card
          className={`overflow-hidden transition-all duration-300 hover:shadow-lg cursor-pointer rounded-md w-full min-w-md md:min-w-lg mx-auto ${className}`}
        >
          {/* Today's Offer Badge */}
          {product.isTodayOffer && (
            <div className="absolute top-3 right-3 z-20">
              <Badge
                variant="secondary"
                className="bg-primary text-yellow-900 font-semibold shadow-md hover:bg-yellow-400 transition-colors text-base px-2 py-1 rounded-pill "
              >
                عرض اليوم
              </Badge>
            </div>
          )}

          <div className="relative w-full h-64 overflow-hidden bg-gray-50 p-2 rounded-t-md">
            <Image
              src={primaryImage}
              alt={product.name}
              fill
              className="object-cover transition-transform duration-300 hover:scale-105 w-full rounded-md"
              priority={false}
            />

            {product.stock === 0 && (
              <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
                <Badge variant="destructive" className="text-base font-medium">
                  نفدت الكمية
                </Badge>
              </div>
            )}
          </div>

          {/* Product Info */}
          <CardContent className="pt-2 pb-3 px-3 space-y-2">
            <div className="flex justify-between text-xs text-muted-foreground">
              <span>كود المنتج: {product.sku}</span>
            </div>

            <CardTitle className="text-lg font-semibold line-clamp-2 text-gray-900">
              {product.name}
            </CardTitle>

            <div className="flex justify-end items-center">
              {hasDiscount ? (
                <div className="flex flex-col items-end gap-1">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="text-base line-through text-muted-foreground">
                      {formatCurrency(product.price)}
                    </span>
                    <span className="text-xl font-bold text-primary">
                      {formatCurrency(product.salePrice!)}
                    </span>
                  </div>
                  <span className="text-sm text-primary font-medium">
                    خصم {Number(product.discount).toFixed(0)}%
                  </span>
                </div>
              ) : (
                <span className="text-xl font-bold text-primary">
                  {formatCurrency(product.price)}
                </span>
              )}
            </div>

            {product.shortDesc && (
              <p className="text-sm text-muted-foreground line-clamp-2 mt-2">
                {product.shortDesc}
              </p>
            )}
          </CardContent>
        </Card>
      </Link>
    </div>
  );
};

export default ProductCard;
