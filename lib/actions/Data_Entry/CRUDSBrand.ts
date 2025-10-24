/* eslint-disable @typescript-eslint/no-explicit-any */
"use server";
import { prisma } from "@/db/prisma";
import { requireAdminEntryAction } from "@/lib/auth-guard";
import { uploadFile } from "@/lib/fileUpload";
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

    // Utility type guards

    const isFile = (v: unknown): v is File => v instanceof File;

    // Handle logo
    if (isFile(payload.logo)) {
      const logoRes = await uploadFile(payload.logo, "brands");
      if (!logoRes.success)
        throw new Error(logoRes.message ?? "Logo upload failed");
      logo = logoRes.urls[0];
    } else {
      logo = payload.logo;
    }

    // Handle banner
    if (isFile(payload.banner)) {
      const bannerRes = await uploadFile(payload.banner, "brands");
      if (!bannerRes.success)
        throw new Error(bannerRes.message ?? "Banner upload failed");
      banner = bannerRes.urls[0];
    } else {
      banner = payload.banner;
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
  } catch (error: any) {
    return {
      success: false,
      message: error?.message ?? "❌ حدث خطأ أثناء معالجة العلامه التجاريه.",
    };
  }
}
