"use client";

import { useRouter } from "next/navigation";
import { useToast } from "@/hooks/use-toast";
import {
  ArrowLeft,
  Loader,
  Minus,
  Plus,
  ShoppingBag,
  Trash2,
} from "lucide-react";
import {
  Table,
  TableBody,
  TableHead,
  TableHeader,
  TableRow,
  TableCell,
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { formatCurrency } from "@/lib/utils";
import Image from "next/image";
import Link from "next/link";

import { CartItem } from "@/types";
import {
  useCart,
  useAddToCart,
  useRemoveFromCart,
  useClearCart,
} from "@/hooks/cart-hooks";

/* ------------------------------------------------------------------ buttons */
function AddButton({
  onClick,
  loading,
}: {
  onClick: () => void;
  loading: boolean;
}) {
  return (
    <Button
      disabled={loading}
      variant="outline"
      size="sm"
      type="button"
      className="h-8 w-8 p-0 rounded-full"
      onClick={onClick}
    >
      {loading ? (
        <Loader className="w-3 h-3 animate-spin" />
      ) : (
        <Plus className="w-3 h-3" />
      )}
    </Button>
  );
}

function RemoveButton({
  onClick,
  loading,
}: {
  onClick: () => void;
  loading: boolean;
}) {
  return (
    <Button
      disabled={loading}
      variant="outline"
      size="sm"
      type="button"
      className="h-8 w-8 p-0 rounded-full"
      onClick={onClick}
    >
      {loading ? (
        <Loader className="w-3 h-3 animate-spin" />
      ) : (
        <Minus className="w-3 h-3" />
      )}
    </Button>
  );
}

/* ---------------------------------------------------------------- CartTable */
const CartTable = () => {
  const router = useRouter();
  const { toast } = useToast();

  const { data: cart, isLoading: cartLoading } = useCart();

  // Mutations - toasts are handled in the hooks
  const addMutation = useAddToCart();
  const removeMutation = useRemoveFromCart();
  const clearMutation = useClearCart();

  // Combined loading state
  const isLoading =
    addMutation.isPending ||
    removeMutation.isPending ||
    clearMutation.isPending;

  /* --------------- handlers --------------- */
  const handleAdd = (item: CartItem) => {
    if (!navigator.onLine) {
      toast({
        variant: "destructive",
        description: "لا يوجد اتصال بالإنترنت. يرجى التحقق من شبكتك.",
      });
      return;
    }
    addMutation.mutate(item);
  };

  const handleRemove = (item: CartItem) => {
    if (!navigator.onLine) {
      toast({
        variant: "destructive",
        description: "لا يوجد اتصال بالإنترنت. يرجى التحقق من شبكتك.",
      });
      return;
    }
    removeMutation.mutate(item.productId);
  };

  const handleClear = () => {
    if (!navigator.onLine) {
      toast({
        variant: "destructive",
        description: "لا يوجد اتصال بالإنترنت. يرجى التحقق من شبكتك.",
      });
      return;
    }
    clearMutation.mutate();
  };

  const handleCheckout = () => {
    if (!navigator.onLine) {
      toast({
        variant: "destructive",
        description: "لا يوجد اتصال بالإنترنت. يرجى التحقق من شبكتك.",
      });
      return;
    }
    router.push("/shipping-address");
  };

  /* ---------------------------------------- */

  // Loading state
  if (cartLoading) {
    return (
      <div className="container max-w-7xl mx-auto px-4 py-8" dir="rtl">
        <div className="flex items-center justify-center py-16">
          <Loader className="w-8 h-8 animate-spin" />
        </div>
      </div>
    );
  }

  // Empty cart
  if (!cart || cart.items.length === 0) {
    return (
      <div className="container max-w-7xl mx-auto px-4 py-8" dir="rtl">
        <Card className="text-center py-16">
          <CardContent className="flex flex-col items-center gap-6">
            <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center">
              <ShoppingBag className="w-12 h-12 text-gray-400" />
            </div>
            <div className="space-y-2">
              <h2 className="text-2xl font-semibold text-gray-900">
                سلة التسوق فارغة
              </h2>
              <p className="text-gray-600">
                لم تقم بإضافة أي منتجات إلى سلة التسوق بعد
              </p>
            </div>
            <Button asChild className="px-8">
              <Link href="/">
                <ArrowLeft className="w-4 h-4 ml-2" />
                تصفح المنتجات
              </Link>
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  /* ------------ filled cart UI ------------ */
  return (
    <div className="container max-w-7xl mx-auto px-4 py-8" dir="rtl">
      <div className="flex items-center gap-3 mb-8">
        <ShoppingBag className="w-8 h-8 text-primary" />
        <h2 className="text-3xl font-bold text-gray-900">سلة التسوق</h2>
      </div>

      <div className="grid lg:grid-cols-4 gap-8">
        {/* Cart Items */}
        <div className="lg:col-span-3 space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center justify-between">
                <span>المنتجات ({cart.items.length})</span>
                <Button
                  variant="ghost"
                  size="sm"
                  className="text-red-600 hover:text-red-700"
                  onClick={handleClear}
                  disabled={isLoading}
                >
                  {clearMutation.isPending ? (
                    <Loader className="w-4 h-4 ml-1 animate-spin" />
                  ) : (
                    <Trash2 className="w-4 h-4 ml-1" />
                  )}
                  إفراغ السلة
                </Button>
              </CardTitle>
            </CardHeader>

            <CardContent className="p-0">
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow className="border-b">
                      <TableHead className="text-right font-semibold">
                        المنتج
                      </TableHead>
                      <TableHead className="text-center font-semibold">
                        الكمية
                      </TableHead>
                      <TableHead className="text-center font-semibold">
                        السعر
                      </TableHead>
                      <TableHead className="text-center font-semibold">
                        الإجمالي
                      </TableHead>
                    </TableRow>
                  </TableHeader>

                  <TableBody>
                    {cart.items.map((item) => (
                      <TableRow
                        key={item.slug}
                        className="border-b last:border-b-0"
                      >
                        <TableCell className="py-6">
                          <Link
                            href={`/product/${item.slug}`}
                            className="flex items-center gap-4 hover:opacity-80 transition-opacity"
                          >
                            <div className="relative w-16 h-16 bg-gray-100 rounded-lg overflow-hidden flex-shrink-0">
                              <Image
                                src={item.image}
                                alt={item.name}
                                fill
                                className="object-cover"
                              />
                            </div>
                            <div className="flex-1 min-w-0">
                              <h3 className="font-medium text-gray-900 line-clamp-2">
                                {item.name}
                              </h3>
                            </div>
                          </Link>
                        </TableCell>

                        <TableCell>
                          <div className="flex items-center justify-center gap-3">
                            <RemoveButton
                              onClick={() => handleRemove(item)}
                              loading={isLoading}
                            />
                            <span className="font-medium text-lg min-w-[2rem] text-center">
                              {item.quantity}
                            </span>
                            <AddButton
                              onClick={() => handleAdd(item)}
                              loading={isLoading}
                            />
                          </div>
                        </TableCell>

                        <TableCell className="text-center">
                          <span className="font-medium">
                            {formatCurrency(item.price)}
                          </span>
                        </TableCell>

                        <TableCell className="text-center">
                          <span className="font-semibold text-lg">
                            {formatCurrency(item.price * item.quantity)}
                          </span>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Order Summary */}
        <div className="lg:col-span-1">
          <Card className="sticky top-4">
            <CardHeader>
              <CardTitle className="text-xl">ملخص الطلب</CardTitle>
            </CardHeader>

            <CardContent className="space-y-4">
              <div className="space-y-3">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">عدد العناصر:</span>
                  <span className="font-medium">
                    {cart.items.reduce(
                      (total, item) => total + item.quantity,
                      0
                    )}
                  </span>
                </div>

                <Separator />

                <div className="flex justify-between text-lg font-bold">
                  <span>المجموع الكلي:</span>
                  <span className="text-primary">
                    {formatCurrency(cart.totalItemsPrice)}
                  </span>
                </div>

                <div className="p-3 rounded-lg bg-gray-100">
                  <p className="text-sm font-medium">طريقة الدفع:</p>
                  <p className="text-sm mt-1">إنستا باي عبر رقم المالك</p>
                </div>
              </div>

              <div className="space-y-3 pt-4">
                <Button
                  className="w-full h-12 text-base"
                  disabled={isLoading}
                  onClick={handleCheckout}
                >
                  {isLoading ? (
                    <Loader className="w-5 h-5 animate-spin ml-2" />
                  ) : (
                    <ArrowLeft className="w-5 h-5 ml-2" />
                  )}
                  المتابعة للدفع
                </Button>

                <Button
                  variant="outline"
                  className="w-full h-12 text-base"
                  asChild
                >
                  <Link href="/">متابعة التسوق</Link>
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default CartTable;
