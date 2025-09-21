"use server";
import { prisma } from "@/db/prisma";
import { requireAdminEntryAction } from "@/lib/auth-guard";
import { uploadImageToImgBB } from "@/lib/imgBB";
import { revalidatePath } from "next/cache";

interface BrandPayload {
  id?: string;
  name: string;
  slug: string;
  banner: File | string;
  logo: File | string;
}

export async function createOrUpdateBrand(
  payload: BrandPayload,
  isEditSession = false
) {
  try {
    await requireAdminEntryAction();
    let logo: string;
    let banner: string;

    const isString = (v: unknown): v is string => typeof v === "string";
    const isFile = (v: unknown): v is File => v instanceof File;

    if (isString(payload.logo) && isString(payload.banner)) {
      // both are strings
      logo = payload.logo;
      banner = payload.banner;
    } else if (isFile(payload.logo) && isFile(payload.banner)) {
      // both are files
      const [logoUrl, bannerUrl] = await Promise.all([
        uploadImageToImgBB(payload.logo),
        uploadImageToImgBB(payload.banner),
      ]);
      logo = logoUrl;
      banner = bannerUrl;
    } else {
      if (isFile(payload.logo)) {
        logo = await uploadImageToImgBB(payload.logo);
      } else {
        logo = payload.logo;
      }

      if (isFile(payload.banner)) {
        banner = await uploadImageToImgBB(payload.banner);
      } else {
        banner = payload.banner;
      }
    }
    if (isEditSession) {
      await prisma.brand.update({
        where: { id: payload.id },
        data: {
          name: payload.name,
          slug: payload.slug,
          banner,
          logo,
        },
      });
    } else {
      await prisma.brand.create({
        data: {
          name: payload.name,
          slug: payload.slug,
          banner,
          logo,
        },
      });
    }

    revalidatePath("/admin/brands");

    return {
      success: true,
      message: isEditSession
        ? "✅ تم تحديث العلامه التجاريه بنجاح."
        : "✅ تم إنشاء العلامه التجاريه بنجاح.",
    };
  } catch {
    return {
      success: false,
      message: "❌ حدث خطأ أثناء معالجة العلامه التجاريه.",
    };
  }
}
