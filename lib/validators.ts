// lib/validations/product.ts
import { z } from "zod";
import {
  basicSecureString,
  secureEgyptianPhone,
  secureName,
  securePassword,
  secureText,
} from "./securityHelpers";

export const productSchema = z.object({
  id: z.string().optional(),
  name: z.string().min(1, "اسم المنتج مطلوب"),
  slug: z.string().min(1),
  description: z.string().min(1, "وصف المنتج مطلوب"),
  shortDesc: z.string().min(1, "الوصف المختصر مطلوب"),
  sku: z.string().min(1, "كود المنتج مطلوب"),
  price: z.coerce.number().min(0, "السعر لا يمكن أن يكون سالباً"),
  discount: z.coerce
    .number()
    .min(0)
    .max(100, "الخصم يجب أن يكون بين 0 و 100")
    .optional(),
  salePrice: z.number().min(0).optional(),
  stock: z.coerce.number().min(0),
  isTodayOffer: z.boolean(),

  subcategoryId: z.string().min(1, "يجب اختيار فئة فرعية"),
  brandId: z.string().optional(),

  images: z.union([
    // For inserting - File array
    z.custom<File[]>().refine((val) => Array.isArray(val) && val.length > 0, {
      message: "يرجى اختيار صورة واحدة على الأقل",
    }),
    // For editing - string array
    z.array(z.string()).min(1, "يرجى اختيار صورة واحدة على الأقل"),
  ]),

  attributes: z.record(z.string(), z.string()).optional(),
});

//schema for inserting brands
export const brandSchema = z.object({
  name: z.string().min(1, "required"),
  slug: z.string().min(1, "required"),
  logo: z.union([z.string(), z.custom<File>()]),
  banner: z.union([z.string(), z.custom<File>()]),
});

///////
///////
export const signInSchema = z.object({
  phoneNumber: secureEgyptianPhone(),
  password: basicSecureString("كلمة المرور", 8, 50),
});

///////
///////

export const signUpSchema = signInSchema
  .extend({
    name: secureName(),
    password: securePassword(),
    confirmPassword: basicSecureString("تأكيد كلمة المرور", 8, 50),
  })
  .refine((data) => data.password === data.confirmPassword, {
    path: ["confirmPassword"],
    message: "كلمتا المرور غير متطابقتين",
  })
  .refine((data) => data.name.toLowerCase() !== data.password.toLowerCase(), {
    path: ["password"],
    message: "كلمة المرور يجب أن تختلف عن الاسم",
  });

///////
///////
export const shippingAddressSchema = z.object({
  fullName: secureName(3, 40),
  streetAddress: secureText("عنوان الشارع", 10, 60),
  city: secureText("المدينة", 3, 15),
  district: secureText("الحي أو المنطقة", 3, 25),
});

///////
///////

export const updateProfileSchema = z.object({
  name: secureName(),
  phoneNumber: secureEgyptianPhone(),
});
