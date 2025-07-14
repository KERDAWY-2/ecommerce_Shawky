"use server";

import { prisma } from "@/db/prisma";
import { ProductFormType } from "../validatorss";

export async function getAllCategories() {
  const cats = await prisma.category.findMany({
    select: {
      id: true,
      name: true,
    },
  });

  return JSON.parse(JSON.stringify(cats));
}

export async function getAllBrands() {
  const cats = await prisma.brand.findMany({
    select: {
      id: true,
      name: true,
    },
  });

  return JSON.parse(JSON.stringify(cats));
}

export async function getSubcategoriesByCategoryId(categoryId: string) {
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

export async function createProduct(formData: ProductFormType) {
  const {
    name,
    slug,
    description,
    shortDesc,
    sku,
    price,
    discount,
    salePrice,
    stock,
    isActive,
    isFeatured,
    subcategoryId,
    brandId,
    attributes,
  } = formData;

  try {
    const result = await prisma.$transaction(async (tx) => {
      // 1. Create the product
      const product = await tx.product.create({
        data: {
          name,
          slug,
          description,
          shortDesc,
          sku,
          price,
          discount: discount || 0,
          salePrice,
          stock,
          isActive,
          isFeatured,
          subcategoryId,
          brandId: brandId || null,
          images: [], // Handle later if needed
        },
      });

      // 2. Create ProductAttribute values if present
      if (attributes && typeof attributes === "object") {
        const attributeEntries = Object.entries(attributes).map(
          ([attributeId, value]) => ({
            productId: product.id,
            attributeId,
            value: value.toString(),
          })
        );

        await tx.productAttribute.createMany({
          data: attributeEntries,
        });
      }

      return product;
    });

    return {
      success: true,
      message: "✅ تم إنشاء المنتج بنجاح",
      productId: result.id,
    };
  } catch {
    return { success: false, message: "حدث خطأ أثناء إنشاء المنتج" };
  }
}
