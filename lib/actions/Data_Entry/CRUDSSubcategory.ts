"use server";

import { prisma } from "@/db/prisma";
import { revalidatePath } from "next/cache";
import getSlug from "speakingurl";
import { Filter, FilterOption } from "@/types";
import { uploadImageToImgBB } from "@/lib/imgBB";
import { requireAdminEntryAction } from "@/lib/auth-guard";

// add option to a specific attribute ( filter )
export async function addOptionToAttribute({
  attributeId,
  displayName,
}: {
  attributeId: string;
  displayName: string;
}) {
  try {
    await requireAdminEntryAction();
    const value = getSlug(displayName, { lang: "ar" });

    await prisma.attributeOption.create({
      data: {
        attributeId,
        displayName,
        value,
      },
    });

    revalidatePath("/admin/subcategories/create");
    return { success: true };
  } catch {
    return { success: false, message: "حدث خطا" };
  }
}

//when user select category this function called to get the attributes and filters to this category
export async function getAttributesByCategoryId(categoryId: string) {
  await requireAdminEntryAction();
  const attributes = await prisma.attribute.findMany({
    where: { categoryId },
    select: {
      id: true,
      name: true,
      options: {
        select: {
          id: true,
          displayName: true,
        },
      },
    },
  });

  const final = attributes.map((attr) => ({
    attributeId: attr.id,
    attributeName: attr.name,
    options: attr.options,
  }));

  return JSON.parse(JSON.stringify(final));
}

///////////////////////
interface CreateSubCategoryPayload {
  name: string;
  slug: string;
  categoryId: string;
  image?: File | string;
  filters: Record<string, string[]>; // attributeId => optionIds[]
  id?: string;
}

// filters: {
//     "00a9072d-45dd-4171-a2f9-c18febba37b5": [
//       "630cffb9-ddab-4d25-886a-1f99ded09e8f",
//       "30629444-c5e0-44a2-9506-fb21979334f3",
//       "cf30a521-dacf-48f5-bcd0-a35ffb36cab1",
//     ],
//     "a73abbab-33e3-49bf-a4b5-3f0003bf5276": [
//       "3a3d950f-227a-4aed-983e-e417d568b740",
//       "37e6c200-06d9-4971-8105-49485f15940e",
//     ],
//   },

export async function createOrUpdateSubCategory(
  payload: CreateSubCategoryPayload,
  isEditSession = false
) {
  try {
    await requireAdminEntryAction();
    let image: string;

    if (typeof payload.image === "string") {
      // If the image is a URL or existing string
      image = payload.image;
    } else {
      // If the image is a File
      image = await uploadImageToImgBB(payload.image!);
    }

    const result = await prisma.$transaction(async (tx) => {
      let subcategory;

      if (isEditSession && payload.id) {
        //  UPDATE
        subcategory = await tx.subCategory.update({
          where: { id: payload.id },
          data: {
            name: payload.name,
            slug: payload.slug,
            categoryId: payload.categoryId,
            image,
          },
        });

        // ❗ Remove old filter option relations
        await tx.subCategoryAttributeOption.deleteMany({
          where: { subcategoryId: payload.id },
        });
      } else {
        //  CREATE
        subcategory = await tx.subCategory.create({
          data: {
            name: payload.name,
            slug: payload.slug,
            categoryId: payload.categoryId,
            image,
          },
        });
      }

      // Flatten and insert filter options
      const filterOptionIds = Object.values(payload.filters).flat();

      if (filterOptionIds.length > 0) {
        await tx.subCategoryAttributeOption.createMany({
          data: filterOptionIds.map((optionId) => ({
            subcategoryId: subcategory.id,
            optionId,
          })),
          skipDuplicates: true,
        });
      }

      return subcategory;
    });

    revalidatePath("/admin/subcategories");

    return {
      success: true,
      message: isEditSession
        ? "✅ تم تحديث الفئة الفرعية بنجاح."
        : "✅ تم إنشاء الفئة الفرعية بنجاح.",
      data: result,
    };
  } catch (error) {
    console.error("❌ Error in createOrUpdateSubCategory:", error);
    return {
      success: false,
      message: "❌ حدث خطأ أثناء معالجة الفئة الفرعية.",
    };
  }
}

export async function getSubCategoryForEdit(id: string) {
  await requireAdminEntryAction();
  const subCategory = await prisma.subCategory.findUnique({
    where: { id },
    select: {
      id: true,
      name: true,
      slug: true,
      image: true,
      category: {
        select: { id: true },
      },
      filterableOptions: {
        select: {
          option: {
            select: {
              id: true,
              attributeId: true,
            },
          },
        },
      },
    },
  });

  if (!subCategory) throw new Error("Subcategory not found");

  const selectedOptionIds = new Set(
    subCategory.filterableOptions.map((fo) => fo.option.id)
  );

  // Fetch all attributes for this category and their options
  const attributes = await prisma.attribute.findMany({
    where: {
      categoryId: subCategory.category.id,
    },
    select: {
      id: true,
      name: true,
      slug: true,
      options: {
        select: {
          id: true,
          value: true,
          displayName: true,
        },
      },
    },
  });

  const filters: Filter[] = [];
  const selectedFilters: Record<string, string[]> = {};

  for (const attr of attributes) {
    const options: FilterOption[] = [];

    for (const opt of attr.options) {
      options.push({
        id: opt.id,
        value: opt.value,
        displayName: opt.displayName,
      });

      if (selectedOptionIds.has(opt.id)) {
        if (!selectedFilters[attr.id]) {
          selectedFilters[attr.id] = [];
        }

        selectedFilters[attr.id].push(opt.id);
      }
    }

    filters.push({
      attributeId: attr.id,
      attributeName: attr.name,
      options,
    });
  }

  return {
    id: subCategory.id,
    name: subCategory.name,
    slug: subCategory.slug,
    image: subCategory.image,
    categoryId: subCategory.category.id,
    attributes: filters,
    selectedFilters,
  };
}

export async function getSubcategoriesByCategoryId(categoryId: string) {
  await requireAdminEntryAction();
  const subcategories = await prisma.subCategory.findMany({
    where: { categoryId },
    orderBy: { createdAt: "desc" },
    select: {
      id: true,
      name: true,
      slug: true,
      category: {
        select: {
          name: true,
        },
      },
    },
  });

  return JSON.parse(JSON.stringify(subcategories));
}
