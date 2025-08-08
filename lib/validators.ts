// lib/validations/product.ts
import { z } from "zod";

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

export type ProductFormType = z.infer<typeof productSchema>;

export const signInSchema = z.object({
  phoneNumber: z
    .string({ required_error: "رقم الهاتف مطلوب" })
    .min(1, "رقم الهاتف مطلوب")
    .regex(/^[0-9+\-\s()]+$/, "تنسيق رقم الهاتف غير صحيح")
    .min(10, "رقم الهاتف يجب أن يحتوي على 10 أرقام على الأقل")
    .max(15, "رقم الهاتف يجب ألا يزيد عن 15 رقمًا"),

  password: z
    .string({ required_error: "كلمة المرور مطلوبة" })
    .min(1, "كلمة المرور مطلوبة")
    .min(6, "كلمة المرور يجب أن تكون أكثر من 6 أحرف")
    .max(24, "كلمة المرور يجب ألا تزيد عن 24 حرفًا"),
});

export const signUpSchema = signInSchema
  .extend({
    name: z
      .string({ required_error: "الاسم مطلوب" })
      .min(1, "الاسم مطلوب")
      .min(6, "يجب أن يحتوي الاسم على 6 أحرف على الأقل")
      .max(50, "يجب ألا يزيد الاسم عن 50 حرفًا"),

    confirmPassword: z.string({
      required_error: "يرجى تأكيد كلمة المرور",
    }),
  })
  .refine((data) => data.password === data.confirmPassword, {
    path: ["confirmPassword"],
    message: "كلمتا المرور غير متطابقتين",
  });

//schema for shipping address
export const shippingAddressSchema = z.object({
  fullName: z
    .string({
      required_error: "الاسم الكامل مطلوب",
    })
    .min(3, "يجب أن يحتوي الاسم على 3 أحرف على الأقل")
    .max(40, "يجب ألا يزيد الاسم عن 40 حرفًا"),

  streetAddress: z
    .string({
      required_error: "عنوان الشارع مطلوب",
    })
    .min(10, "يجب أن يحتوي العنوان على 10 أحرف على الأقل")
    .max(60, "يجب ألا يزيد العنوان عن 60 حرفًا"),

  city: z
    .string({
      required_error: "المدينة مطلوبة",
    })
    .min(3, "يجب أن تحتوي المدينة على 3 أحرف على الأقل")
    .max(15, "يجب ألا يزيد اسم المدينة عن 15 حرفًا"),

  district: z
    .string({
      required_error: "الحي أو المنطقة مطلوب",
    })
    .min(3, "يجب أن يحتوي اسم الحي على 3 أحرف على الأقل")
    .max(25, "يجب ألا يزيد اسم الحي عن 25 حرفًا"),
});

//schema for inserting brands
export const brandSchema = z.object({
  name: z.string().min(1, "required"),
  slug: z.string().min(1, "required"),
  logo: z.union([z.string(), z.custom<File>()]),
  banner: z.union([z.string(), z.custom<File>()]),
});
