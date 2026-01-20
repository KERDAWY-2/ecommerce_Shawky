"use server";

import { ProductFormType } from "@/app/entry/products/create/CreateProductForm";
import { prisma } from "@/db/prisma";
import { requireAdminEntryAction } from "@/lib/auth-guard";
import { RES_PER_PAGE } from "@/lib/constants";
import { uploadFile } from "@/lib/fileUpload";

export async function getAllCategories() {
  await requireAdminEntryAction();
  const cats = await prisma.category.findMany({
    select: {
      id: true,
      name: true,
    },
  });

  return JSON.parse(JSON.stringify(cats));
}

export async function getAllBrands() {
  await requireAdminEntryAction();
  const brands = await prisma.brand.findMany({
    select: {
      id: true,
      name: true,
    },
  });

  return JSON.parse(JSON.stringify(brands));
}

export async function getSubcategoriesByCategoryId(categoryId: string) {
  await requireAdminEntryAction();
  const subcats = await prisma.subCategory.findMany({
    where: { categoryId },
    select: {
      id: true,
      name: true,
    },
  });

  return JSON.parse(JSON.stringify(subcats));
}

export async function getAttributesBySubCategoryId(subcategoryId: string) {
  await requireAdminEntryAction();
  const allowedOptions = await prisma.subCategoryAttributeOption.findMany({
    where: { subcategoryId },
    include: {
      option: {
        include: {
          attribute: true,
        },
      },
    },
  });

  const grouped: Record<
    string,
    {
      attributeId: string;
      attributeName: string;
      options: { id: string; displayName: string; value: string }[];
    }
  > = {};

  for (const item of allowedOptions) {
    const attrId = item.option.attribute.id;
    if (!grouped[attrId]) {
      grouped[attrId] = {
        attributeId: attrId,
        attributeName: item.option.attribute.name,
        options: [],
      };
    }

    grouped[attrId].options.push({
      id: item.option.id,
      value: item.option.value,
      displayName: item.option.displayName,
    });
  }

  return Object.values(grouped);
}

// Main product create/update function using new image upload logic
export async function createOrUpdateProduct(
  formData: ProductFormType,
  isEditSession = false,
) {
  await requireAdminEntryAction();
  const {
    id,
    name,
    slug,
    description,
    shortDesc,
    sku,
    price,
    discount,
    salePrice,
    stock,
    isTodayOffer,
    subcategoryId,
    brandId,
    attributes,
    images,
  } = formData;

  let imageUrls: string[] = [];

  // Handle images: File[] or string[]
  if (typeof images[0] === "string") {
    imageUrls = images as string[];
  } else if (images[0] instanceof File) {
    const res = await uploadFile(images as File[], "products");
    if (!res.success) throw new Error(res.message ?? "فشل رفع الصور");
    imageUrls = res.urls;
  } else {
    throw new Error("Invalid image format.");
  }

  try {
    const result = await prisma.$transaction(async (tx) => {
      let product;

      if (isEditSession && id) {
        product = await tx.product.update({
          where: { id },
          data: {
            name,
            slug,
            description,
            shortDesc,
            sku,
            price,
            discount: discount === 0 ? null : discount,
            salePrice: discount === 0 ? null : salePrice,
            stock,
            isTodayOffer,
            subcategoryId,
            brandId: brandId || null,
            images: imageUrls,
          },
        });

        await tx.productAttribute.deleteMany({
          where: { productId: id },
        });
      } else {
        product = await tx.product.create({
          data: {
            name,
            slug,
            description,
            shortDesc,
            sku,
            price,
            discount: discount === 0 ? null : discount,
            salePrice: discount === 0 ? null : salePrice,
            stock,
            isTodayOffer,
            subcategoryId,
            brandId: brandId || null,
            images: imageUrls,
          },
        });
      }

      if (attributes && typeof attributes === "object") {
        const attributeEntries = Object.entries(attributes).map(
          ([attributeId, value]) => ({
            productId: product.id,
            attributeId,
            value: value.toString(),
          }),
        );

        await tx.productAttribute.createMany({
          data: attributeEntries,
        });
      }

      return product;
    });

    return {
      success: true,
      message: isEditSession
        ? "✅ تم تحديث المنتج بنجاح"
        : "✅ تم إنشاء المنتج بنجاح",
      productId: result.id,
    };
  } catch (err) {
    console.log(err);
    return {
      success: false,
      message: "❌ حدث خطأ أثناء معالجة المنتج",
    };
  }
}

// Other read functions remain unchanged (no upload)
export async function getProductForEdit(productId: string) {
  await requireAdminEntryAction();

  const product = await prisma.product.findUnique({
    where: { id: productId },
    include: {
      attributes: {
        select: {
          value: true,
          attributeId: true,
        },
      },
    },
  });

  if (!product) throw new Error("المنتج غير موجود");

  const attributes: Record<string, string> = {};
  for (const attrOption of product.attributes) {
    attributes[attrOption.attributeId] = attrOption.value;
  }

  // ✅ Type narrowing for images
  const images =
    Array.isArray(product.images) &&
    product.images.every((img) => typeof img === "string")
      ? (product.images as string[])
      : [];

  return {
    id: product.id,
    name: product.name,
    slug: product.slug,
    description: product.description,
    shortDesc: product.shortDesc,
    sku: product.sku,
    price: Number(product.price),
    discount: product.discount ? Number(product.discount) : undefined,
    salePrice: product.salePrice ? Number(product.salePrice) : undefined,
    stock: Number(product.stock),
    isTodayOffer: product.isTodayOffer,
    brandId: product.brandId || undefined,
    subcategoryId: product.subcategoryId,
    images,
    attributes,
  };
}

export async function getCategoryEditBySubcategoryId(id: string) {
  await requireAdminEntryAction();
  const category = await prisma.subCategory.findUnique({
    where: { id },
    include: {
      category: {
        select: {
          name: true,
          id: true,
        },
      },
    },
  });

  if (!category) throw new Error("المنتج غير موجود");

  return {
    name: category.category.name,
    id: category.category.id,
  };
}

export async function getProductsBySubcategory(
  page: number,
  subcategoryId?: string,
) {
  await requireAdminEntryAction();
  let where = {};

  if (subcategoryId) where = { subcategoryId };
  try {
    const products = await prisma.product.findMany({
      where,
      select: {
        id: true,
        name: true,
        slug: true,
        description: true,
        shortDesc: true,
        sku: true,
        price: true,
        discount: true,
        salePrice: true,
        stock: true,
        images: true,
        isTodayOffer: true,
      },
      take: RES_PER_PAGE,
      orderBy: { createdAt: "desc" },
      skip: (page - 1) * RES_PER_PAGE,
    });

    const productCount = await prisma.product.count({
      where: { subcategoryId },
    });

    return {
      products: JSON.parse(JSON.stringify(products)),
      productCount,
    };
  } catch (error) {
    console.error("Error fetching products by subcategory:", error);
    throw new Error("Failed to fetch products");
  }
}
