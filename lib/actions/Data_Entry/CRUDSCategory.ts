/* eslint-disable @typescript-eslint/no-explicit-any */
"use server";
import { prisma } from "@/db/prisma";
import { requireAdminEntryAction } from "@/lib/auth-guard";
import { uploadFile } from "@/lib/fileUpload";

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
    let imageUrl: string | undefined = undefined;

    if (data.image instanceof File) {
      const uploadRes = await uploadFile(data.image, "categories");
      if (!uploadRes.success)
        throw new Error(uploadRes.message || "Image upload failed");
      imageUrl = uploadRes.urls[0]; // Always array, take the first if only one image
    } else if (typeof data.image === "string" && data.image.length > 0) {
      imageUrl = data.image;
    }

    await prisma.category.create({
      data: {
        name: data.name,
        slug: data.slug,
        image: imageUrl,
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
  } catch (error: any) {
    return {
      success: false,
      message: error.message ?? "❌ حدث خطأ أثناء الإنشاء",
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
    image: cat.image ?? undefined, // Ensures string | undefined, fixes TS mismatch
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
      const uploadRes = await uploadFile(data.image, "categories");
      if (!uploadRes.success)
        throw new Error(uploadRes.message || "Image upload failed");
      image = uploadRes.urls[0];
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
