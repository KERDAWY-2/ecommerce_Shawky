"use server";
import { prisma } from "@/db/prisma";
import { requireAdminEntryAction } from "@/lib/auth-guard";
import { uploadImageToImgBB } from "@/lib/imgBB";

export async function getAllAttributes() {
  await requireAdminEntryAction();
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
  image?: File | string;
  newAttributes?: { name: string; slug: string }[];
  existingAttributeIds?: string[];
}) {
  try {
    await requireAdminEntryAction();
    if (typeof data.image === "string") return;

    const image = await uploadImageToImgBB(data.image!);
    await prisma.category.create({
      data: {
        name: data.name,
        slug: data.slug,
        image,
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
      message: "❌ حدث خطأ أثناء الإنشاء",
    };
  }
}

export async function getCategoryForEdit(id: string) {
  await requireAdminEntryAction();
  const cat = await prisma.category.findUnique({
    where: { id },
    select: {
      id: true,
      name: true,
      slug: true,
      image: true,
      attributes: {
        select: {
          id: true,
          name: true,
          slug: true,
        },
      },
    },
  });
  if (!cat) return;

  return {
    id: cat.id,
    name: cat.name,
    slug: cat.slug,
    image: cat.image ?? undefined,
    attributes: cat.attributes.map((attr) => ({
      isNew: false,
      existingId: attr.id,
      name: attr.name,
      slug: attr.slug,
    })),
  };
}

export async function updateCategoryWithAttributes(data: {
  id: string;
  name: string;
  slug: string;
  image?: File | string;
  newAttributes?: { name: string; slug: string }[];
  existingAttributeIds?: string[];
}) {
  try {
    await requireAdminEntryAction();
    let image: string | undefined;

    if (data.image instanceof File) {
      image = await uploadImageToImgBB(data.image);
    } else if (typeof data.image === "string" && data.image.length > 0) {
      image = data.image;
    }

    await prisma.category.update({
      where: { id: data.id },
      data: {
        name: data.name,
        slug: data.slug,
        image,
        attributes: {
          connect: (data.existingAttributeIds || []).map((id) => ({ id })),
          create: data.newAttributes || [],
        },
      },
    });

    return {
      success: true,
      message: "✅ تم تحديث القسم بنجاح",
    };
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
  } catch (error: any) {
    return {
      success: false,
      message: error.message,
    };
  }
}

export async function getAllCategoriesWithAttributes() {
  await requireAdminEntryAction();
  const cats = await prisma.category.findMany({
    include: {
      attributes: {
        select: {
          id: true,
          name: true,
        },
      },
    },
    orderBy: {
      name: "asc",
    },
  });

  return JSON.parse(JSON.stringify(cats));
}
