"use server";
import { prisma } from "@/db/prisma";

export async function getAllAttributes() {
  const attributes = await prisma.attribute.findMany({
    select: {
      id: true,
      name: true,
      slug: true,
    },
  });

  return JSON.parse(JSON.stringify(attributes));
}

export async function createCategoryWithAttributes(data: {
  name: string;
  slug: string;
  newAttributes?: { name: string; slug: string }[];
  existingAttributeIds?: string[];
}) {
  try {
    // const session = await auth();
    // if (!session || session.user.role === "user")
    //   throw new Error("No user or not authorized");

    await prisma.category.create({
      data: {
        name: data.name,
        slug: data.slug,
        attributes: {
          create: data.newAttributes || [],
          connect: (data.existingAttributeIds || []).map((id) => ({ id })),
        },
      },
    });

    return {
      success: true,
      message: "✅ تم إنشاء القسم بنجاح",
    };
  } catch {
    return {
      success: false,
      message: "حدث خطأ أثناء الإنشاء",
    };
  }
}
