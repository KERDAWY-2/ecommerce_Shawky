"use server";

import { prisma } from "@/db/prisma";
import { uploadMultipleImagesToImgBB } from "@/lib/imgBB";
import { ProductFormType } from "@/lib/validators";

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
  const brands = await prisma.brand.findMany({
    select: {
      id: true,
      name: true,
    },
  });

  return JSON.parse(JSON.stringify(brands));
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

export async function createOrUpdateProduct(
  formData: ProductFormType,
  isEditSession = false
) {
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

  // ✅ Handle images as string[] or File[]
  if (typeof images[0] === "string") {
    imageUrls = images as string[];
  } else if (images[0] instanceof File) {
    imageUrls = await uploadMultipleImagesToImgBB(images as File[]);
  } else {
    throw new Error("Invalid image format.");
  }

  try {
    const result = await prisma.$transaction(async (tx) => {
      let product;

      if (isEditSession && id) {
        // ✅ Update existing product
        product = await tx.product.update({
          where: { id },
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
            isTodayOffer,
            subcategoryId,
            brandId: brandId || null,
            images: imageUrls,
          },
        });

        // ✅ Remove old attributes
        await tx.productAttribute.deleteMany({
          where: { productId: id },
        });
      } else {
        // ✅ Create new product
        product = await tx.product.create({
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
            isTodayOffer,
            subcategoryId,
            brandId: brandId || null,
            images: imageUrls,
          },
        });
      }

      // ✅ Insert new attribute values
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
      message: isEditSession
        ? "✅ تم تحديث المنتج بنجاح"
        : "✅ تم إنشاء المنتج بنجاح",
      productId: result.id,
    };
  } catch {
    return {
      success: false,
      message: "❌ حدث خطأ أثناء معالجة المنتج",
    };
  }
}

export async function getProductForEdit(productId: string) {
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

  // Build attributes object for RHF defaultValues
  const attributes: Record<string, string> = {};

  for (const attrOption of product.attributes) {
    attributes[attrOption.attributeId] = attrOption.value;
  }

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
    images: product.images,
    attributes,
    // in the format { [attributeId]: selectedValue }
  };
}
