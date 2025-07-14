"use server";

import { prisma } from "@/db/prisma";
import { revalidatePath } from "next/cache";
import getSlug from "speakingurl";

// add option to a specific attribute ( filter )
export async function addOptionToAttribute({
  attributeId,
  displayName,
}: {
  attributeId: string;
  displayName: string;
}) {
  try {
    const slug = getSlug(displayName, { lang: "ar" });

    await prisma.attributeOption.create({
      data: {
        attributeId,
        displayName,
        value: slug,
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
  image?: string;
  filters: Record<string, string[]>; // attributeId => optionIds[]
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

export async function createSubCategoryWithFilters(
  payload: CreateSubCategoryPayload
) {
  try {
    // Use a transaction to ensure consistency
    const result = await prisma.$transaction(async (tx) => {
      // 1. Create the subcategory
      const subcategory = await tx.subCategory.create({
        data: {
          name: payload.name,
          slug: payload.slug,
          categoryId: payload.categoryId,
          image: payload.image || null,
        },
      });

      // 2. Flatten the filters object to get optionIds
      // get values only then make them in one array using flat
      const subcategoryFilterOptions = Object.values(payload.filters).flat();

      // 3. Map optionIds to insertable objects
      const filterOptionData = subcategoryFilterOptions.map((optionId) => ({
        subcategoryId: subcategory.id,
        optionId,
      }));

      // 4. Bulk insert all allowed filters
      if (filterOptionData.length > 0) {
        await tx.subCategoryAttributeOption.createMany({
          data: filterOptionData,
          skipDuplicates: true,
        });
      }

      return subcategory;
    });

    // Revalidate admin UI if needed
    revalidatePath("/admin/subcategories");

    return {
      success: true,
      message: "✅ تم إنشاء الفئة الفرعية بنجاح.",
      data: result,
    };
  } catch {
    return {
      success: false,
      message: "❌ حدث خطأ أثناء إنشاء الفئة الفرعية.",
    };
  }
}
