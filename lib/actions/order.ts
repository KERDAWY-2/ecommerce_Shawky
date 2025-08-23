/* eslint-disable @typescript-eslint/no-explicit-any */
"use server";
import { auth } from "@/auth";
import { prisma } from "@/db/prisma";
import { OrderItem, ShippingAddress } from "@/types";
import { getCart } from "./cart";
import { revalidatePath } from "next/cache";
import { RES_PER_PAGE } from "../constants";
import { getFuzzyMatches } from "../utils";
import { updateProfileSchema } from "../validators";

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

export async function updateProfile(user: {
  name: string;
  phoneNumber: string;
}) {
  try {
    const session = await auth();

    const currentUser = await prisma.user.findFirst({
      where: {
        id: session?.user?.id,
      },
    });

    if (!currentUser) {
      return { success: false, message: "المستخدم غير موجود" };
    }

    const { phoneNumber, name } = await updateProfileSchema.parseAsync(user);

    await prisma.user.update({
      where: {
        id: currentUser.id,
      },
      data: {
        name,
        phoneNumber,
      },
    });

    return {
      success: true,
      message: "تم تحديث المستخدم بنجاح",
    };
  } catch (error: any) {
    // Handle Prisma unique constraint violation (P2002)
    if (error.code === "P2002") {
      return {
        success: false,
        message: "هذا الرقم مسجل بالفعل",
      };
    }

    // Handle other errors
    return {
      success: false,
      message: error.message || "حدث خطأ غير متوقع",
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

      // Clear cart in database
      await tx.cart.update({
        where: { sessionCartId: cart.sessionCartId },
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
  } catch (error) {
    console.error("Order creation failed:", error);
    return {
      success: false,
      message: "فشل في إنشاء الطلب",
    };
  }
}

export async function getOrderById(id: string) {
  const order = await prisma.order.findUnique({
    where: { id },
    include: { orderItems: true },
  });

  return JSON.parse(JSON.stringify(order));
}

export async function updateOrderToPaid(orderId: string) {
  try {
    const session = await auth();
    if (!session || session.user.role !== "ADMIN")
      throw new Error("not allowed");

    const order = await prisma.order.findFirst({
      where: { id: orderId },
      include: { orderItems: true },
    });

    if (!order) throw new Error("لا يوجد طلب");

    if (order.isPaid) throw new Error("تم دفع الطلب مسبقاً");

    await prisma.$transaction(async (tx) => {
      for (const item of order.orderItems) {
        await tx.product.update({
          where: { id: item.productId },
          data: {
            stock: { increment: -item.quantity },
          },
        });
      }
      await tx.order.update({
        where: { id: orderId },
        data: {
          isPaid: true,
          paidAt: new Date(),
        },
      });
    });
    revalidatePath(`/order/${orderId}`);

    return {
      success: true,
      message: "تم تأكيد دفع الطلب بنجاح",
    };
  } catch (error: any) {
    return {
      success: false,
      message: error.message || "حدث خطأ ما",
    };
  }
}

export async function updateOrderToDelevierd(orderId: string) {
  try {
    const session = await auth();
    if (!session || session.user.role !== "ADMIN")
      throw new Error("not allowed");

    const order = await prisma.order.findFirst({
      where: { id: orderId },
    });

    if (!order) throw new Error("لا يوجد طلب");

    if (!order.isPaid) throw new Error("لم يتم دفع الطلب بعد");

    await prisma.order.update({
      where: { id: orderId },
      data: {
        isDelivered: true,
        deliveredAt: new Date(),
      },
    });

    revalidatePath(`/order/${orderId}`);

    return {
      success: true,
      message: "تم تأكيد توصيل الطلب",
    };
  } catch {
    return {
      success: false,
      message: "حدث خطأ ما",
    };
  }
}

export async function getAllAdminOrders(
  page: number,
  query: string,
  limit = RES_PER_PAGE
) {
  const normalized = query?.trim().toLowerCase();
  const skip = (page - 1) * limit;

  let where = {};

  if (normalized && normalized !== "all") {
    const orders = await prisma.order.findMany({
      include: { user: { select: { name: true, phoneNumber: true } } },
    });

    const userNames = orders.map((o) => ({ name: o.user.name }));
    const { matchedValues } = getFuzzyMatches(userNames, "name", normalized);

    where = {
      user: {
        name: {
          in:
            matchedValues.length > 0 ? matchedValues : ["###___NO_MATCH___###"],
        },
      },
    };
  }

  const orders = await prisma.order.findMany({
    where,
    take: limit,
    skip,
    orderBy: { createdAt: "desc" },
    include: { user: { select: { name: true } } },
  });

  const ordersCount = await prisma.order.count({ where });

  return {
    orders: JSON.parse(JSON.stringify(orders)),
    ordersCount,
  };
}

export async function deleteOrder(id: string) {
  try {
    const session = await auth();

    if (!session || session.user.role !== "ADMIN")
      throw new Error("Not allowed");
    await prisma.order.delete({
      where: { id },
    });

    revalidatePath("/admin/orders");

    return {
      success: true,
      message: "تم حذف الطلب",
    };
  } catch (error: any) {
    return {
      success: false,
      message: error.message || "",
    };
  }
}

export async function getUserOrders(page: number, limit = RES_PER_PAGE) {
  try {
    const session = await auth();
    if (!session) throw new Error("No user");

    const orders = await prisma.order.findMany({
      where: { userId: session.user?.id },
      include: { user: { select: { name: true } } },
      take: limit,
      orderBy: { createdAt: "desc" },
      skip: (page - 1) * limit,
    });

    const ordersCount = await prisma.order.count({
      where: { userId: session?.user?.id },
    });

    return {
      orders: JSON.parse(JSON.stringify(orders)),
      ordersCount,
    };
  } catch {
    return {
      success: false,
      message: "there is an error loading data",
    };
  }
}
