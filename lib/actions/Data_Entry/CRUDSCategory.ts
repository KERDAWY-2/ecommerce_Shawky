/* eslint-disable @typescript-eslint/no-explicit-any */
"use server";
import { prisma } from "@/db/prisma";
import { requireAdminEntryAction } from "@/lib/auth-guard";
import { uploadFile } from "@/lib/fileUpload";

export async function createCategoryWithAttributes(data: {
  name: string;
  slug: string;
  image?: File | string;
  attributes?: { name: string; slug: string }[];
}) {
  try {
    await requireAdminEntryAction();

    let imageUrl: string | undefined;

    if (data.image instanceof File) {
      const uploadRes = await uploadFile(data.image, "categories");
      if (!uploadRes.success)
        throw new Error(uploadRes.message || "Image upload failed");
      imageUrl = uploadRes.urls[0];
    } else if (typeof data.image === "string" && data.image.length > 0) {
      imageUrl = data.image;
    }

    await prisma.category.create({
      data: {
        name: data.name,
        slug: data.slug,
        image: imageUrl,
        attributes: {
          create: data.attributes || [],
        },
      },
    });

    return { success: true, message: "✅ تم إنشاء القسم بنجاح" };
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
    image: cat.image ?? undefined,
    existingToEditAttributes: cat.attributes.map((attr) => ({
      id: attr.id,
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
  attributes?: { id?: string; name: string; slug: string }[];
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

    const submittedAttributes = data.attributes || [];

    // IDs still present in the form — these are kept as-is
    const submittedExistingIds = submittedAttributes
      .filter((a) => a.id)
      .map((a) => a.id!);

    // No id → brand new attribute
    const toCreate = submittedAttributes
      .filter((a) => !a.id)
      // eslint-disable-next-line @typescript-eslint/no-unused-vars
      .map(({ id, ...rest }) => rest);

    // Fetch current attribute IDs from DB for this category
    const existingAttributes = await prisma.attribute.findMany({
      where: { categoryId: data.id },
      select: { id: true },
    });

    // Attributes removed from the form → delete them (cascades to their AttributeOptions)
    const toDeleteIds = existingAttributes
      .map((a) => a.id)
      .filter((id) => !submittedExistingIds.includes(id));

    await prisma.$transaction([
      ...(toDeleteIds.length > 0
        ? [prisma.attribute.deleteMany({ where: { id: { in: toDeleteIds } } })]
        : []),

      prisma.category.update({
        where: { id: data.id },
        data: {
          name: data.name,
          slug: data.slug,
          image,
          attributes: {
            create: toCreate,
          },
        },
      }),
    ]);

    return { success: true, message: "✅ تم تحديث القسم بنجاح" };
  } catch (error: any) {
    return {
      success: false,
      message: error.message ?? "❌ حدث خطأ أثناء التحديث",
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
