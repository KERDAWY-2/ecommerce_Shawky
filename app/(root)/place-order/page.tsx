import { auth } from "@/auth";
import { getCart } from "@/lib/actions/cart";
import { redirect } from "next/navigation";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Cart, ShippingAddress } from "@/types";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import Image from "next/image";
import { formatCurrency } from "@/lib/utils";
// import PlaceOrderForm from "./PlaceOrderForm";
import { Metadata } from "next";
import { Separator } from "@/components/ui/separator";
import {
  MapPin,
  CreditCard,
  Package,
  Edit,
  ShoppingBag,
  AlertCircle,
} from "lucide-react";
import { getUser } from "@/lib/actions/order";
import PlaceOrderForm from "./PlaceOrderForm";

export const metadata: Metadata = {
  title: "تأكيد الطلب",
};

async function PlaceOrderPage() {
  const cart = (await getCart()) as Cart;
  const session = await auth();

  if (!cart || cart.items.length === 0) redirect("/cart");

  if (!session) throw new Error("No user");

  const userId = session?.user?.id;
  if (!userId) throw new Error("No user ID");

  const user = await getUser(userId);

  if (!user.address) redirect("/shipping-address");

  const { fullName, city, district, streetAddress } =
    user.address as ShippingAddress;

  return (
    <div className="container max-w-7xl mx-auto px-4 py-8">
      <div className="flex items-center gap-3 mb-8">
        <ShoppingBag className="w-8 h-8 text-primary" />
        <h1 className="text-3xl font-bold text-gray-900">تأكيد الطلب</h1>
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Order Details */}
        <div className="lg:col-span-2 space-y-6">
          {/* Shipping Address */}
          <Card className="shadow-sm">
            <CardHeader className="pb-4">
              <CardTitle className="flex items-center gap-3 text-xl">
                <MapPin className="w-5 h-5 text-primary" />
                عنوان الشحن
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="bg-gray-50 p-4 rounded-lg">
                <p className="font-semibold text-gray-900 mb-2">{fullName}</p>
                <p className="text-gray-700 leading-relaxed">{streetAddress}</p>
                <p className="text-gray-700">
                  {district} - {city}
                </p>
              </div>
              <div className="pt-2">
                <Button variant="outline" size="sm" asChild>
                  <Link href="/shipping-address">
                    <Edit className="w-4 h-4 ml-2" />
                    تعديل العنوان
                  </Link>
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Payment Instructions */}
          <Card className="shadow-sm">
            <CardHeader className="pb-4">
              <CardTitle className="flex items-center gap-3 text-xl">
                <CreditCard className="w-5 h-5 text-primary" />
                طريقة الدفع والتواصل
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="bg-gradient-to-r from-blue-50 to-indigo-50 p-6 rounded-lg border border-blue-200">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <CreditCard className="w-6 h-6 text-blue-600" />
                  </div>
                  <div className="space-y-3">
                    <div>
                      <h3 className="font-semibold text-blue-900 text-lg">
                        الدفع عبر إنستاباي
                      </h3>
                    </div>
                    <div className="space-y-2">
                      <div className="flex items-center gap-2 text-sm text-blue-800">
                        <div className="w-5 h-5 bg-blue-200 rounded-full flex items-center justify-center">
                          <span className="text-blue-600 text-xs font-bold">
                            1
                          </span>
                        </div>
                        <span>سيتم التواصل معك من قبل المالك</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm text-blue-800">
                        <div className="w-5 h-5 bg-blue-200 rounded-full flex items-center justify-center">
                          <span className="text-blue-600 text-xs font-bold">
                            2
                          </span>
                        </div>
                        <span>إرسال رقم إنستاباي للدفع</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm text-blue-800">
                        <div className="w-5 h-5 bg-blue-200 rounded-full flex items-center justify-center">
                          <span className="text-blue-600 text-xs font-bold">
                            3
                          </span>
                        </div>
                        <span>تأكيد الدفع وشحن الطلب</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Order Items */}
          <Card className="shadow-sm">
            <CardHeader className="pb-4">
              <CardTitle className="flex items-center gap-3 text-xl">
                <Package className="w-5 h-5 text-primary" />
                عناصر الطلب ({cart.items.length})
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
                    {cart.items.map((item) => (
                      <TableRow
                        key={item.slug}
                        className="border-b last:border-b-0"
                      >
                        <TableCell className="py-4">
                          <Link
                            href={`/product/${item.slug}`}
                            className="flex items-center gap-4 hover:opacity-80 transition-opacity"
                          >
                            <div className="relative w-14 h-14 bg-gray-100 rounded-lg overflow-hidden flex-shrink-0">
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
                        <TableCell className="text-center">
                          <span className="font-medium">{item.quantity}</span>
                        </TableCell>
                        <TableCell className="text-center">
                          <span className="font-medium">
                            {formatCurrency(item.price)}
                          </span>
                        </TableCell>
                        <TableCell className="text-center">
                          <span className="font-semibold text-primary">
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
          <Card className="sticky top-4 shadow-lg">
            <CardHeader>
              <CardTitle className="text-xl">ملخص الطلب</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-3">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">عدد المنتجات:</span>
                  <span className="font-medium">
                    {cart.items.reduce((a, c) => a + c.quantity, 0)}
                  </span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">المجموع الكلي:</span>
                  <span className="font-medium">
                    {formatCurrency(cart.totalItemsPrice)}
                  </span>
                </div>
                <Separator />
                <div className="flex justify-between text-lg font-bold">
                  <span>الإجمالي النهائي:</span>
                  <span className="text-primary text-xl">
                    {formatCurrency(cart.totalItemsPrice)}
                  </span>
                </div>
              </div>

              {/* Payment Process Information */}
              <div className="bg-gradient-to-r from-green-50 to-emerald-50 p-4 rounded-lg border border-green-200">
                <div className="flex items-start gap-3">
                  <AlertCircle className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="font-medium text-green-900 text-sm">
                      عملية الدفع
                    </p>
                    <p className="text-green-800 text-sm mt-1">
                      بعد تأكيد الطلب، سيتم التواصل معك مباشرة لإتمام عملية
                      الدفع عبر إنستاباي
                    </p>
                  </div>
                </div>
              </div>

              <div className="pt-4">
                <PlaceOrderForm />
              </div>

              {/* Security Badge */}
              <div className="text-center pt-4">
                <div className="flex items-center justify-center gap-2 text-sm text-gray-600">
                  <div className="w-4 h-4 bg-green-500 rounded-full flex items-center justify-center">
                    <span className="text-white text-xs">✓</span>
                  </div>
                  <span>خدمة موثوقة ومضمونة</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}

export default PlaceOrderPage;
