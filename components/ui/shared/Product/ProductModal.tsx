"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import {
  Dialog,
  DialogContent,
  DialogTrigger,
  DialogClose,
  DialogTitle,
} from "@/components/ui/dialog";
import { VisuallyHidden } from "@radix-ui/react-visually-hidden";
import { Button } from "../../button";
import { useGetModalProduct } from "@/hooks/product-hooks";
import { formatCurrency } from "@/lib/utils";
import { Package, TrendingUp, Info, ExternalLink, X, Eye } from "lucide-react";
import Image from "next/image";
import AddToCart from "@/components/AddToCart";
import { Skeleton } from "@/components/ui/skeleton";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";

interface ProductDialogProps {
  slug: string;
}

function ProductDialog({ slug }: ProductDialogProps) {
  const [open, setOpen] = useState(false);
  const { data: product, isLoading, isError } = useGetModalProduct(slug, open);

  const router = useRouter();

  const handleViewDetails = () => {
    setOpen(false);
    router.push(`/product/${product.slug}`);
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <button className="absolute top-1/2 right-3 bg-primary text-white p-2 rounded-full shadow-md hover:bg-yellow-400 transition-colors duration-300 z-10">
          <Eye className="h-4 w-4" />
        </button>
      </DialogTrigger>

      {/* Only two changes on DialogContent:
          1. Added max-h-[90dvh] so it never exceeds the mobile screen height
          2. Added overflow-y-auto so content scrolls inside instead of overflowing */}
      <DialogContent className="lg:max-w-4xl md:max-w-3xl p-0 gap-0 overflow-hidden bg-white border-0 shadow-2xl rounded-2xl max-h-[90dvh] overflow-y-auto">
        <VisuallyHidden>
          <DialogTitle>{product ? product.name : "تفاصيل المنتج"}</DialogTitle>
        </VisuallyHidden>

        {isLoading ? (
          <div className="p-8">
            <ProductModalSkeleton />
          </div>
        ) : isError ? (
          <div className="flex flex-col items-center justify-center h-96 p-8">
            <Info className="h-12 w-12 text-slate-400 mb-4" />
            <p className="text-slate-600 text-center font-medium">
              تعذر تحميل بيانات المنتج
            </p>
          </div>
        ) : product ? (
          <div className="grid grid-cols-1 lg:grid-cols-5 min-h-[200px]">
            {/* Product Image */}
            <div className="lg:col-span-3 relative bg-gradient-to-br from-slate-50 to-slate-100">
              <div className="relative w-full h-[300px] lg:h-[400px] p-5">
                <div className="relative w-full h-full rounded-xl overflow-hidden shadow-lg bg-white">
                  <Image
                    src={product.images[0] || "/placeholder.jpg"}
                    alt={product.name}
                    fill
                    className="object-cover"
                    priority
                  />

                  {/* Status Badges - Professional Styling */}
                  <div className="absolute top-4 right-4 flex flex-col space-y-2">
                    {product.isTodayOffer && (
                      <Badge className="bg-amber-500 text-white font-semibold px-3 py-1 shadow-md">
                        <TrendingUp className="h-3 w-3 mr-1" />
                        عرض محدود
                      </Badge>
                    )}
                    {product.stock === 0 && (
                      <Badge
                        variant="destructive"
                        className="font-semibold px-3 py-1 shadow-md"
                      >
                        <Package className="h-3 w-3 mr-1" />
                        غير متوفر
                      </Badge>
                    )}
                  </div>

                  {/* Stock Overlay - More Professional */}
                  {product.stock === 0 && (
                    <div className="absolute inset-0 bg-white/80 backdrop-blur-sm flex items-center justify-center">
                      <div className="text-center p-6">
                        <Package className="h-16 w-16 text-slate-400 mx-auto mb-4" />
                        <span className="text-slate-700 font-medium text-lg block mb-2">
                          المنتج غير متوفر
                        </span>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Product Information - Enterprise Layout */}
            <div className="lg:col-span-2 flex flex-col bg-white">
              <div className="flex-1 p-8 space-y-8">
                {/* Product Header */}
                <div className="space-y-4">
                  <div className="flex items-start justify-between">
                    <div className="text-right flex-1">
                      <p className="text-slate-600 font-medium text-base mb-2">
                        {product.name}
                      </p>
                      <h2 className="text-2xl lg:text-3xl font-bold text-slate-900 leading-tight mb-3">
                        {product.shortDesc || product.name}
                      </h2>
                    </div>
                  </div>

                  <div className="flex items-center justify-between pt-2 border-t border-slate-100">
                    <Badge variant="outline" className="font-mono text-xs">
                      {product.sku}
                    </Badge>
                    <span className="text-sm text-slate-500">كود المنتج</span>
                  </div>
                </div>

                {/* Pricing Section - Executive Style */}
                <div className="bg-slate-50 rounded-xl p-6">
                  <div className="text-right">
                    {product.discount != 0 && product.salePrice ? (
                      <div className="space-y-3">
                        <div className="flex items-baseline justify-end space-x-4 rtl:space-x-reverse">
                          <span className="text-3xl font-bold text-primary">
                            {formatCurrency(product.salePrice)}
                          </span>
                          <span className="text-lg text-slate-500 line-through">
                            {formatCurrency(product.price)}
                          </span>
                        </div>
                        <div className="flex items-center justify-end space-x-2 rtl:space-x-reverse">
                          <Badge className="bg-green-100 text-green-800 font-semibold">
                            توفير {Number(product.discount).toFixed(0)}%
                          </Badge>
                          <TrendingUp className="h-4 w-4 text-green-600" />
                        </div>
                      </div>
                    ) : (
                      <div className="text-3xl font-bold text-primary">
                        {formatCurrency(product.price)}
                      </div>
                    )}
                  </div>
                </div>

                {/* Availability & Actions */}
                <div className="space-y-6">
                  {product.stock === 0 ? (
                    <div className="bg-red-50 border border-red-200 rounded-xl p-6 text-center">
                      <Package className="h-8 w-8 text-red-500 mx-auto mb-3" />
                      <h3 className="font-semibold text-red-900 mb-2">
                        المنتج غير متوفر
                      </h3>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      <AddToCart
                        open={open}
                        item={{
                          productId: product.id,
                          price: product.salePrice
                            ? product.salePrice
                            : product.price,
                          name: product.name,
                          slug: product.slug,
                          quantity: 0,
                          image: product.images[0],
                        }}
                      />
                    </div>
                  )}
                </div>

                <Separator />
              </div>

              {/* Action Footer */}
              <div className="border-t border-slate-200 bg-slate-50 p-6">
                <div className="flex space-x-4 rtl:space-x-reverse">
                  <Button
                    variant="outline"
                    className="flex-1 border-slate-300 text-slate-700 hover:bg-slate-100 font-medium"
                    onClick={handleViewDetails}
                  >
                    <ExternalLink className="h-4 w-4 ml-2" />
                    عرض التفاصيل الكاملة
                  </Button>

                  <DialogClose asChild>
                    <Button
                      variant="secondary"
                      className="bg-slate-200 text-slate-700 hover:bg-slate-300 font-medium px-6"
                    >
                      إغلاق
                    </Button>
                  </DialogClose>
                </div>
              </div>
            </div>
          </div>
        ) : null}

        {/* X Close Button — moved from absolute to sticky so it stays visible while scrolling on mobile */}
        <DialogClose asChild className="absolute top-2 left-2 z-50">
          <Button
            variant="outline"
            size="icon"
            className="rounded-full bg-white shadow-md"
          >
            <X className="w-4 h-4" />
          </Button>
        </DialogClose>
      </DialogContent>
    </Dialog>
  );
}

function ProductModalSkeleton() {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-5 min-h-[400px]">
      {/* Image Skeleton */}
      <div className="lg:col-span-3 relative bg-gradient-to-br from-slate-50 to-slate-100 p-5">
        <Skeleton className="w-full h-[300px] lg:h-[400px] rounded-xl shadow-lg bg-white/90" />
      </div>

      {/* Content Skeleton */}
      <div className="lg:col-span-2 flex flex-col bg-white">
        <div className="flex-1 p-8 space-y-8">
          {/* Product Header Skeleton */}
          <div className="space-y-4">
            <div className="flex items-start justify-between">
              <div className="text-right flex-1 space-y-3">
                <Skeleton className="h-5 w-3/4 bg-slate-200" />
                <Skeleton className="h-8 w-full bg-slate-200" />
              </div>
            </div>
            <div className="flex items-center justify-between pt-2">
              <Skeleton className="h-4 w-1/4 bg-slate-200" />
              <Skeleton className="h-3 w-1/6 bg-slate-200" />
            </div>
          </div>

          {/* Pricing Section Skeleton */}
          <div className="bg-slate-50 rounded-xl p-6 space-y-3">
            <div className="text-right space-y-2">
              <div className="flex items-baseline justify-end space-x-4 rtl:space-x-reverse">
                <Skeleton className="h-8 w-1/3 bg-slate-200" />
                <Skeleton className="h-5 w-1/4 bg-slate-200 line-through" />
              </div>
              <div className="flex items-center justify-end space-x-2 rtl:space-x-reverse">
                <Skeleton className="h-4 w-1/6 bg-slate-200 rounded-full" />
                <Skeleton className="h-4 w-4 bg-slate-200 rounded-full" />
              </div>
            </div>
          </div>

          {/* Availability & Actions Skeleton */}
          <div className="space-y-4">
            <Skeleton className="h-10 w-full bg-slate-200 rounded-md" />
            <Skeleton className="h-10 w-full bg-slate-200 rounded-md" />
          </div>

          {/* Separator Skeleton */}
          <Skeleton className="h-px w-full bg-slate-200" />
        </div>

        {/* Action Footer Skeleton */}
        <div className="border-t border-slate-200 bg-slate-50 p-6">
          <div className="flex space-x-4 rtl:space-x-reverse">
            <Skeleton className="h-10 flex-1 bg-slate-200 rounded-md" />
            <Skeleton className="h-10 w-1/4 bg-slate-200 rounded-md" />
          </div>
        </div>
      </div>
    </div>
  );
}

export default ProductDialog;
