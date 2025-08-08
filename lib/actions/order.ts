"use server";
import { auth } from "@/auth";
import { prisma } from "@/db/prisma";
import { OrderItem, ShippingAddress } from "@/types";
import { getCart } from "./cart";

export async function getUser(id: string) {
  const user = await prisma.user.findFirst({
    where: { id },
  });

  if (!user) throw new Error("المستخدم غير موجود");

  return JSON.parse(JSON.stringify(user));
}

export async function updateUserAddress(address: ShippingAddress) {
  try {
    const session = await auth();

    const currentUser = await prisma.user.findFirst({
      where: { id: session?.user?.id },
    });

    if (!currentUser) throw new Error("المستخدم غير موجود");

    await prisma.user.update({
      where: { id: currentUser.id },
      data: { address: address },
    });

    return {
      success: true,
      message: "تم تحديث العنوان بنجاح",
    };
  } catch (error) {
    if (error instanceof Error) {
      if (error.message.includes("Record to update not found")) {
        return {
          success: false,
          message: "المستخدم غير موجود",
        };
      }
    }
    return {
      success: false,
      message: "فشل في تحديث العنوان",
    };
  }
}

export async function createOrder() {
  try {
    const userId = (await auth())?.user?.id;
    if (!userId) throw new Error("لا يوجد مستخدم مسجل الدخول");

    const user = await getUser(userId);
    if (!user) throw new Error("لم يتم العثور على المستخدم");

    const shippingAddress = user.address;
    if (!shippingAddress) throw new Error("لم يتم العثور على عنوان الشحن");

    const phoneNumber = user.phoneNumber;
    if (!phoneNumber) throw new Error("رقم الهاتف غير متوفر");

    const cart = await getCart();
    if (!cart || cart.items.length === 0) throw new Error("السلة فارغة");

    const totalPrice = cart.totalItemsPrice;

    const order = {
      userId,
      shippingAddress,
      phoneNumber,
      totalPrice,
    };

    const insertedOrderId = await prisma.$transaction(async (tx) => {
      const insertedOrder = await tx.order.create({
        data: order,
      });

      for (const item of cart.items) {
        const orderItem = {
          orderId: insertedOrder.id,
          productId: item.productId,
          quantity: item.quantity,
          price: item.price,
          name: item.name,
          slug: item.slug,
          image: item.image,
        } satisfies OrderItem;

        await tx.orderItem.create({
          data: orderItem,
        });
      }

      await tx.cart.update({
        where: { id: cart.id },
        data: {
          items: [],
          totalItemsPrice: 0,
        },
      });

      return insertedOrder.id;
    });

    if (!insertedOrderId) throw new Error("فشل في إنشاء الطلب");

    return {
      success: true,
      message: "تم إنشاء الطلب بنجاح",
      redirectTo: `/order/${insertedOrderId}`,
    };
  } catch {
    return {
      success: false,
      message: "فشل في إنشاء الطلب",
    };
  }
}
