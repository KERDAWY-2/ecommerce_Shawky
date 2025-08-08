"use client";

import { useRouter } from "next/navigation";
import { useToast } from "@/hooks/use-toast";
import { useTransition } from "react";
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

import { Cart, CartItem } from "@/types";
import {
  useCart, // shared cache reader
  useAddToCart, // optimistic add
  useRemoveFromCart, // optimistic remove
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
const CartTable = ({ cart }: { cart?: Cart | null }) => {
  const router = useRouter();
  const { toast } = useToast();
  const [isPending, startTransition] = useTransition();

  /* if parent supplies cart use it, otherwise subscribe */
  const { data: liveCart } = useCart(cart === undefined);
  const currentCart = cart ?? liveCart ?? null;

  /* optimistic mutations configured earlier */
  const addMutation = useAddToCart();
  const removeMutation = useRemoveFromCart();

  /* --------------- handlers --------------- */
  const handleAdd = (item: CartItem) =>
    startTransition(async () => {
      const { success, message } = await addMutation.mutateAsync(item);
      toast({
        variant: success ? "default" : "destructive",
        description: message,
      });
    });

  const handleRemove = (item: CartItem) =>
    startTransition(async () => {
      const { success, message } = await removeMutation.mutateAsync(
        item.productId
      );
      toast({
        variant: success ? "default" : "destructive",
        description: message,
      });
    });

  /* ---------------------------------------- */
  if (!currentCart || currentCart.items.length === 0) {
    return (
      <div className="container max-w-7xl mx-auto px-4 py-8" dir="rtl">
        {/* empty-cart card (unchanged) */}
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

  /* ------------ filled cart UI (markup unchanged) ------------ */
  return (
    <div className="container max-w-7xl mx-auto px-4 py-8" dir="rtl">
      <div className="flex items-center gap-3 mb-8">
        <ShoppingBag className="w-8 h-8 text-primary" />
        <h2 className="text-3xl font-bold text-gray-900 mb-3">سلة التسوق</h2>
      </div>

      <div className="grid lg:grid-cols-4 gap-8">
        {/* Items */}
        <div className="lg:col-span-3 space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center justify-between">
                <span>المنتجات ({currentCart.items.length})</span>
                <Button
                  variant="ghost"
                  size="sm"
                  className="text-red-600 hover:text-red-700"
                  /* TODO: implement clear-all mutation */
                >
                  <Trash2 className="w-4 h-4 ml-1" />
                  مسح الكل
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
                        المجموع
                      </TableHead>
                    </TableRow>
                  </TableHeader>

                  <TableBody>
                    {currentCart.items.map((item) => (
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
                              loading={isPending}
                            />
                            <span className="font-medium text-lg min-w-[2rem] text-center">
                              {item.quantity}
                            </span>
                            <AddButton
                              onClick={() => handleAdd(item)}
                              loading={isPending}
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

        {/* Summary */}
        <div className="lg:col-span-1">
          <Card className="sticky top-4">
            <CardHeader>
              <CardTitle className="text-xl">ملخص الطلب</CardTitle>
            </CardHeader>

            <CardContent className="space-y-4">
              <div className="space-y-3">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">عدد المنتجات:</span>
                  <span className="font-medium">
                    {currentCart.items.reduce((a, c) => a + c.quantity, 0)}
                  </span>
                </div>

                <Separator />

                <div className="flex justify-between text-lg font-bold">
                  <span>الإجمالي:</span>
                  <span className="text-primary">
                    {formatCurrency(currentCart.totalItemsPrice)}
                  </span>
                </div>

                <div className="bg-blue-50 p-3 rounded-lg">
                  <p className="text-sm text-blue-800 font-medium">
                    طريقة الدفع :
                  </p>
                  <p className="text-sm text-blue-700 mt-1">
                    إنستاباي عبر رقم المالك
                  </p>
                </div>
              </div>

              <div className="space-y-3 pt-4">
                <Button
                  className="w-full h-12 text-base"
                  disabled={isPending}
                  onClick={() =>
                    startTransition(() => router.push("/shipping-address"))
                  }
                >
                  {isPending ? (
                    <Loader className="w-5 h-5 animate-spin ml-2" />
                  ) : (
                    <ArrowLeft className="w-5 h-5 ml-2" />
                  )}
                  متابعة إلى الدفع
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
