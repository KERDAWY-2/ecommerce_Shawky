// lib/validations/product.ts
import { z } from "zod";

export const productSchema = z.object({
  name: z.string().min(1, "اسم المنتج مطلوب"),
  slug: z.string().min(1),
  description: z.string().optional(),
  shortDesc: z.string().optional(),
  sku: z.string().min(1, "كود المنتج مطلوب"),
  price: z.coerce.number().min(0, "السعر لا يمكن أن يكون سالباً"),
  discount: z.coerce.number().min(0).max(100, "الخصم يجب أن يكون بين 0 و 100"),
  salePrice: z.number().min(0),
  stock: z.coerce.number().min(0),
  isActive: z.boolean(),
  isFeatured: z.boolean(),
  subcategoryId: z.string().min(1, "يجب اختيار فئة فرعية"),
  brandId: z.string().min(1, "يجب اختيار علامة تجارية"),
  attributes: z.record(z.string(), z.string()).optional(),
});

export type ProductFormType = z.infer<typeof productSchema>;
