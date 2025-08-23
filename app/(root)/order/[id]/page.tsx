import { notFound, redirect } from "next/navigation";
import { Metadata } from "next";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import {
  Table,
  TableHeader,
  TableHead,
  TableRow,
  TableBody,
  TableCell,
} from "@/components/ui/table";
import { Separator } from "@/components/ui/separator";
import { Button } from "@/components/ui/button";
import Image from "next/image";
import Link from "next/link";
import {
  ShoppingBag,
  MapPin,
  CreditCard,
  Package,
  CheckCircle,
  Clock,
  Truck,
  Calendar,
} from "lucide-react";

import {
  getOrderById,
  updateOrderToDelevierd,
  updateOrderToPaid,
} from "@/lib/actions/order";
import { formatCurrency, formatDateTime } from "@/lib/utils";
import { Order } from "@/types";
import PaymentSteps from "@/components/PaymentSteps";
import Actionbtn from "./ActionBtn";
import { auth } from "@/auth";

export const metadata: Metadata = {
  title: "تفاصيل الطلب",
};

export default async function OrderDetailsPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const order = (await getOrderById(id)) as Order;
  const session = await auth();

  if (!order) notFound();
  if (order.orderItems.length === 0) redirect("/cart");

  // Redirect the user if they don't own the order
  if (order.userId !== session?.user?.id && session?.user?.role !== "ADMIN") {
    return redirect("/unauthorized");
  }

  const {
    shippingAddress,
    totalPrice,
    orderItems,
    isPaid,
    isDelivered,
    paidAt,
    deliveredAt,
  } = order;

  return (
    <div className="container max-w-6xl mx-auto px-4 py-8" dir="rtl">
      {/* Page Header */}
      <div className="flex items-center gap-4 mb-8">
        <ShoppingBag className="w-8 h-8 text-primary" />
        <h1 className="text-3xl font-bold text-gray-900">تفاصيل الطلب</h1>
        <span
          className={`px-4 py-2 rounded-full text-sm font-medium flex items-center gap-2 ${
            isDelivered
              ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
              : "bg-amber-50 text-amber-700 border border-amber-200"
          }`}
        >
          {isDelivered ? (
            <>
              <CheckCircle className="w-4 h-4" />
              تم التوصيل
            </>
          ) : (
            <>
              <Clock className="w-4 h-4" />
              قيد المعالجة
            </>
          )}
        </span>
      </div>

      <div className="grid lg:grid-cols-2 gap-8">
        {/* Left Column */}
        <div className="space-y-6">
          {/* Shipping Address */}
          <Card className="shadow-sm">
            <CardHeader>
              <CardTitle className="flex items-center gap-3 text-lg">
                <MapPin className="w-5 h-5 text-primary" />
                عنوان الشحن
              </CardTitle>
            </CardHeader>
            <CardContent>
              {shippingAddress ? (
                <div className="bg-gray-50 p-4 rounded-lg">
                  <p className="font-semibold text-lg text-gray-900 mb-2">
                    {shippingAddress.fullName}
                  </p>
                  <p className="text-gray-700 mb-1">
                    {shippingAddress.streetAddress}
                  </p>
                  <p className="text-gray-700">
                    {shippingAddress.district} - {shippingAddress.city}
                  </p>
                </div>
              ) : (
                <p className="text-gray-500">لا يوجد عنوان مسجل</p>
              )}
            </CardContent>
          </Card>

          {/* Payment Status */}
          <Card className="shadow-sm">
            <CardHeader>
              <CardTitle className="flex items-center gap-3 text-lg">
                <CreditCard className="w-5 h-5 text-primary" />
                حالة الدفع
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="bg-gray-50 p-4 rounded-lg">
                {!isPaid ? (
                  <div className="flex items-start gap-3">
                    <Clock className="w-5 h-5 text-amber-500 mt-0.5 flex-shrink-0" />
                    <div>
                      <p className="font-semibold text-base text-gray-900 mb-1">
                        في انتظار الدفع
                      </p>
                      <p className="text-sm text-gray-600">
                        يرجى اتباع تعليمات الدفع أدناه لإتمام الطلب
                      </p>
                    </div>
                  </div>
                ) : (
                  <div className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-emerald-500 mt-0.5 flex-shrink-0" />
                    <div>
                      <p className="font-semibold text-base text-emerald-700 mb-1">
                        تم الدفع بنجاح
                      </p>
                      <div className="flex items-center gap-2 text-sm text-gray-600">
                        <Calendar className="w-4 h-4" />
                        <span>
                          تاريخ الدفع: {formatDateTime(paidAt!).dateOnly}
                          <br />
                          {formatDateTime(paidAt!).timeOnly}
                        </span>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>

          {/* Delivery Status */}
          {isDelivered && (
            <Card className="shadow-sm">
              <CardHeader>
                <CardTitle className="flex items-center gap-3 text-lg">
                  <Truck className="w-5 h-5 text-primary" />
                  حالة التوصيل
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="bg-gray-50 p-4 rounded-lg ">
                  <div className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-emerald-600 mt-0.5 flex-shrink-0" />
                    <div>
                      <p className="font-semibold text-base text-emerald-700 mb-1">
                        تم التوصيل بنجاح
                      </p>
                      <div className="flex items-center gap-2 text-sm text-gray-600 ">
                        <Calendar className="w-4 h-4" />
                        <span>
                          تاريخ الدفع: {formatDateTime(deliveredAt!).dateOnly}
                          <br />
                          {formatDateTime(deliveredAt!).timeOnly}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Payment Instructions - Only show if not paid */}
          {!isPaid && (
            <Card className="shadow-sm">
              <CardHeader>
                <CardTitle className="flex items-center gap-3 text-lg">
                  <CreditCard className="w-5 h-5 text-primary" />
                  تعليمات الدفع
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="bg-slate-50 p-6 rounded-lg border border-slate-200">
                  <PaymentSteps />
                </div>
              </CardContent>
            </Card>
          )}
        </div>

        {/* Right Column */}
        <div className="space-y-6">
          {/* Order Summary */}
          <Card className="shadow-lg">
            <CardHeader>
              <CardTitle className="text-lg text-gray-900">
                ملخص الطلب
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-4">
                <div className="flex justify-between text-base">
                  <span className="text-gray-600">عدد المنتجات:</span>
                  <span className="font-medium text-gray-900">
                    {orderItems.reduce((a, c) => a + c.quantity, 0)}
                  </span>
                </div>
                <div className="flex justify-between text-base">
                  <span className="text-gray-600">المجموع الكلي:</span>
                  <span className="font-medium text-gray-900">
                    {formatCurrency(totalPrice)}
                  </span>
                </div>
                <Separator />
                <div className="flex justify-between text-xl font-bold">
                  <span className="text-gray-900">الإجمالي النهائي:</span>
                  <span className="text-primary">
                    {formatCurrency(totalPrice)}
                  </span>
                </div>
              </div>

              {order.userId === session?.user?.id && (
                <Button
                  variant="outline"
                  className="w-full border-primary text-primary hover:bg-primary hover:text-white transition-colors"
                  asChild
                >
                  <Link href="/user/orders">عرض جميع الطلبات</Link>
                </Button>
              )}
            </CardContent>
          </Card>

          {/* Order Items */}
          <Card className="shadow-sm">
            <CardHeader>
              <CardTitle className="flex items-center gap-3 text-lg">
                <Package className="w-5 h-5 text-primary" />
                عناصر الطلب ({orderItems.length})
              </CardTitle>
            </CardHeader>
            <CardContent className="p-0">
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow className="border-b bg-gray-50">
                      <TableHead className="text-right font-semibold py-4">
                        المنتج
                      </TableHead>
                      <TableHead className="text-center font-semibold py-4">
                        الكمية
                      </TableHead>
                      <TableHead className="text-center font-semibold py-4">
                        السعر
                      </TableHead>
                      <TableHead className="text-center font-semibold py-4">
                        المجموع
                      </TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {orderItems.map((item) => (
                      <TableRow
                        key={item.slug}
                        className="border-b hover:bg-gray-50 transition-colors"
                      >
                        <TableCell className="py-4">
                          <Link
                            href={`/product/${item.slug}`}
                            className="flex items-center gap-4 hover:opacity-75 transition-opacity"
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
                        <TableCell className="text-center text-gray-700">
                          <span className="font-medium">{item.quantity}</span>
                        </TableCell>
                        <TableCell className="text-center text-gray-700">
                          {formatCurrency(item.price)}
                        </TableCell>
                        <TableCell className="text-center font-semibold text-primary">
                          {formatCurrency(item.price * item.quantity)}
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </CardContent>
          </Card>

          {session.user.role === "ADMIN" && (!isPaid || !isDelivered) && (
            <Card className="shadow-sm">
              <CardHeader>
                <CardTitle className="flex items-center gap-3 text-lg">
                  <CreditCard className="w-5 h-5 text-primary" />
                  إجراءات الإدارة
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {/* Pay button - only when not paid */}
                {session.user.role === "ADMIN" && !isPaid && (
                  <Actionbtn
                    title="تأكيد الدفع"
                    id={id}
                    action={updateOrderToPaid}
                  />
                )}

                {/* Delivery button - only when paid but not delivered */}
                {session.user.role === "ADMIN" && isPaid && !isDelivered && (
                  <Actionbtn
                    title="تأكيد التوصيل"
                    id={id}
                    action={updateOrderToDelevierd}
                  />
                )}
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}
