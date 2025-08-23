"use client";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { formatCurrency, formatDateTime, formatId } from "@/lib/utils";
import { Order } from "@/types";
import { Eye, Phone } from "lucide-react";
import Link from "next/link";

function OrdersList({ orders }: { orders: Order[] }) {
  return (
    <div className="space-y-8 p-6" dir="rtl">
      <h1 className="text-2xl font-bold text-gray-900">الطلبات</h1>

      <div className="overflow-x-auto">
        <Table>
          <TableHeader>
            <TableRow className="bg-muted">
              <TableHead className="text-right font-semibold py-4 px-4 min-w-[100px]">
                المعرف
              </TableHead>
              <TableHead className="text-right font-semibold py-4 px-4 min-w-[140px]">
                التاريخ
              </TableHead>
              <TableHead className="text-right font-semibold py-4 px-4 min-w-[120px]">
                المشتري
              </TableHead>
              <TableHead className="text-right font-semibold py-4 px-4 min-w-[130px]">
                رقم الهاتف
              </TableHead>
              <TableHead className="text-right font-semibold py-4 px-4 min-w-[100px]">
                المجموع
              </TableHead>
              <TableHead className="text-center font-semibold py-4 px-4 min-w-[140px]">
                حالة الدفع
              </TableHead>
              <TableHead className="text-center font-semibold py-4 px-4 min-w-[140px]">
                حالة التوصيل
              </TableHead>
              <TableHead className="text-center font-semibold py-4 px-4 min-w-[100px]">
                الإجراءات
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {orders.length === 0 ? (
              <TableRow>
                <TableCell
                  colSpan={8}
                  className="text-center py-12 text-gray-500"
                >
                  <div className="flex flex-col items-center gap-2">
                    <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center">
                      <Eye className="w-6 h-6 text-gray-400" />
                    </div>
                    <p className="font-medium">لا توجد طلبات</p>
                  </div>
                </TableCell>
              </TableRow>
            ) : (
              orders.map((order) => (
                <TableRow
                  key={order.id}
                  className="hover:bg-muted/30 transition-colors"
                >
                  <TableCell className="py-4 px-4">
                    <span className="font-mono text-sm bg-gray-100 px-2 py-1 rounded text-gray-700">
                      {formatId(order.id)}
                    </span>
                  </TableCell>

                  <TableCell className="py-4 px-4">
                    <div className="text-sm">
                      <p className="font-medium text-gray-900">
                        {formatDateTime(order.createdAt).dateOnly}
                      </p>
                      <p className="text-xs text-gray-500 mt-1">
                        {formatDateTime(order.createdAt).timeOnly}
                      </p>
                    </div>
                  </TableCell>

                  <TableCell className="py-4 px-4">
                    <div className="font-medium text-gray-900 min-w-0">
                      <p
                        className="truncate"
                        title={order.user?.name || "غير محدد"}
                      >
                        {order.user?.name || "غير محدد"}
                      </p>
                    </div>
                  </TableCell>

                  <TableCell className="py-4 px-4">
                    <div className="flex items-center gap-2">
                      <Phone className="w-4 h-4 text-gray-400 flex-shrink-0" />
                      <span
                        className="font-mono text-sm text-gray-700"
                        dir="ltr"
                      >
                        {order.phoneNumber || "غير متوفر"}
                      </span>
                    </div>
                  </TableCell>

                  <TableCell className="py-4 px-4">
                    <span className="font-semibold text-primary text-lg">
                      {formatCurrency(+order.totalPrice)}
                    </span>
                  </TableCell>

                  <TableCell className="py-4 px-4 text-center">
                    {order.isPaid && order.paidAt ? (
                      <div className="space-y-2">
                        <span className="inline-block px-3 py-1 bg-success/10 text-success rounded-full text-xs font-medium border border-success/20">
                          ✓ تم الدفع
                        </span>
                        <p className="text-xs text-gray-500 leading-relaxed">
                          {formatDateTime(order.paidAt).dateOnly}
                          <br />
                          {formatDateTime(order.paidAt).timeOnly}
                        </p>
                      </div>
                    ) : (
                      <span className="inline-block px-3 py-1 bg-warning/10 text-warning rounded-full text-xs font-medium border border-warning/20">
                        ⏳ لم يتم الدفع
                      </span>
                    )}
                  </TableCell>

                  <TableCell className="py-4 px-4 text-center">
                    {order.isDelivered && order.deliveredAt ? (
                      <div className="space-y-2">
                        <span className="inline-block px-3 py-1 bg-success/10 text-success rounded-full text-xs font-medium border border-success/20">
                          ✓ تم التوصيل
                        </span>
                        <p className="text-xs text-gray-500 leading-relaxed">
                          {formatDateTime(order.deliveredAt).dateOnly}
                          <br />
                          {formatDateTime(order.deliveredAt).timeOnly}
                        </p>
                      </div>
                    ) : (
                      <span className="inline-block px-3 py-1 bg-muted text-gray-600 rounded-full text-xs font-medium border border-gray-200">
                        📦 لم يتم التوصيل
                      </span>
                    )}
                  </TableCell>

                  <TableCell className="py-4 px-4 text-center">
                    <Button
                      variant="ghost"
                      size="icon"
                      asChild
                      className="h-8 w-8 hover:bg-gray-100"
                    >
                      <Link href={`/order/${order.id}`}>عرض التفاصيل</Link>
                    </Button>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}

export default OrdersList;
