import { z } from "zod";
import { formatNumberWithDecimal } from "./utils";
import { PAYMENT_METHODS, USER_ROLES } from "./constants";

const currency = z
  .string()
  .refine(
    (value) => /^\d+(\.\d{2})?$/.test(formatNumberWithDecimal(+value)),
    "Price must have exactly two decimal places"
  );

//schema for inserting a product
// will be more for other
export const insertProductSchema = z.object({
  name: z
    .string()
    .min(4, "Name must be at least 4 characters")
    .max(35, "Name must be at most 35 characters"),

  slug: z
    .string()
    .min(4, "Slug must be at least 4 characters")
    .max(35, "Slug must be at most 35 characters"),

  category: z
    .string()
    .min(4, "Category must be at least 4 characters")
    .max(35, "Category must be at most 35 characters"),

  brand: z
    .string()
    .min(4, "Category must be at least 4 characters")
    .max(15, "Category must be at most 15 characters"),

  description: z
    .string()
    .min(4, "Description must be at least 4 characters")
    .max(80, "Description must be at most 50 characters"),

  stock: z.coerce.number(),

  images: z
    .array(z.string())
    .min(1, "Product must be contain at least one image"),

  isFeatured: z.boolean(),

  banner: z.string().nullable(),

  price: currency,
});

export const signInSchema = z.object({
  phoneNumber: z
    .string({ required_error: "Phone number is required" })
    .min(1, "Phone number is required")
    .regex(/^[0-9+\-\s()]+$/, "Invalid phone number format")
    .min(10, "Phone number must be at least 10 digits")
    .max(15, "Phone number must be less than 15 digits"),
  password: z
    .string({ required_error: "Password is required" })
    .min(1, "Password is required")
    .min(6, "Password must be more than 6 characters")
    .max(24, "Password must be less than 24 characters"),
});

export const signUpSchema = signInSchema
  .extend({
    name: z
      .string({ required_error: "Name is required" })
      .min(1, "Name is required")
      .min(6, "Name must be at least 6 characters")
      .max(50, "Name must be less than 50 characters"),
    confirmPassword: z.string({
      required_error: "Please confirm your password",
    }),
  })
  .refine((data) => data.password === data.confirmPassword, {
    path: ["confirmPassword"],
    message: "Passwords do not match",
  });

// Cart Item Schema (that will be filled inside the items array)
export const cartItemSchema = z.object({
  productId: z.string().min(1, "Product is required"),
  name: z.string().min(1, "Name is required"),
  slug: z.string().min(1, "Slug is required"),
  quantity: z.number().nonnegative("must be positive").int(),
  image: z.string().min(1, "Image is required"),
  price: currency,
});

//schema for insert in the cart
export const insertCartSchema = z.object({
  items: z.array(cartItemSchema),
  itemsPrice: currency,
  totalPrice: currency,
  taxPrice: currency,
  shippingPrice: currency,
  sessionCartId: z.string().min(1, "Session cart id is required"),
  userId: z.string().optional().nullable(),
});

//schema for shipping address
export const shippingAddressSchema = z.object({
  fullName: z
    .string({
      required_error: "Full name is required",
    })
    .min(3, "Name must be at least 3 characters")
    .max(20, "Name must not exceed 20 characters"),

  streetAddress: z
    .string({
      required_error: "Street address is required",
    })
    .min(10, "Address must be at least 10 characters")
    .max(40, "Address must not exceed 40 characters"),

  city: z
    .string({
      required_error: "City is required",
    })
    .min(3, "City must be at least 3 characters")
    .max(15, "City must not exceed 15 characters"),

  country: z
    .string({
      required_error: "Country is required",
    })
    .min(3, "Country must be at least 3 characters")
    .max(15, "Country must not exceed 15 characters"),

  postalCode: z
    .string({
      required_error: "Postal code is required",
    })
    .min(8, "Postal code must be at least 8 characters")
    .max(15, "Postal code must not exceed 20 characters"),

  lat: z.number().optional(),

  lng: z.number().optional(),
});

//schema for the payment method
export const paymentMethodSchema = z.object({
  paymentMethod: z
    .string({
      required_error: "Payment method is required",
    })
    .refine((method) => PAYMENT_METHODS.includes(method), {
      message: "Invalid payment method selected",
    }),
});

// Schema for inserting order
export const insertOrderSchema = z.object({
  userId: z.string().min(1, "User is required"),
  itemsPrice: currency,
  shippingPrice: currency,
  taxPrice: currency,
  totalPrice: currency,
  paymentMethod: z
    .string({
      required_error: "Payment method is required",
    })
    .refine((method) => PAYMENT_METHODS.includes(method), {
      message: "Invalid payment method selected",
    }),

  shippingAddress: shippingAddressSchema,
});

//shema for order Item
export const orderItemSchema = z.object({
  productId: z.string().min(1, "Product is required"),
  orderId: z.string().min(1, "Product is required"),
  name: z.string().min(1, "Name is required"),
  slug: z.string().min(1, "Slug is required"),
  quantity: z.number().nonnegative("must be positive").int(),
  image: z.string().min(1, "Image is required"),
  price: currency,
});

//schema for payment result
export const paymentResultSchema = z.object({
  id: z.string(),
  status: z.string(),
  email_address: z.string(),
  pricePaid: z.string(),
});

// schema for updating the profile
export const updateProfileSchema = z.object({
  email: z
    .string({
      required_error: "Email is Required",
    })
    .email("Enter a Valid Email"),
  name: z
    .string({
      required_error: "Name is Required",
    })
    .min(3, "Name must be at least 3 chracters")
    .max(20, "Name must not exceed 20 chracters"),
});

//schema for updating the user

export const updateUserSchema = updateProfileSchema.extend({
  role: z
    .string({
      required_error: "Role is required",
    })
    .refine((role) => USER_ROLES.includes(role), {
      message: "Invalid role selected",
    }),

  id: z.string(),
});

//schema for insering a review

export const insertReviewSchema = z.object({
  title: z
    .string({
      required_error: "Title is required",
    })
    .min(5, "Title must be at least 5 characters")
    .max(40, "Title can't exceed 40 characters"),

  userId: z.string().min(1, "user must be present"),
  productId: z.string().min(1, "product must be present"),

  description: z
    .string({
      required_error: "Description is required",
    })
    .min(20, "Description must be at least 20 characters")
    .max(200, "Description can't exceed 200 characters"),

  rating: z.coerce
    .number({
      required_error: "Rating is required",
      invalid_type_error: "Rating must be a number",
    })
    .min(1, "Rating must be at least 1")
    .max(5, "Rating can't exceed 5"),
});

// 💬 Chat - New!
export const insertChatMessageSchema = z.object({
  chatRoomId: z.string().min(1),
  senderId: z.string().min(1),
  content: z.string().min(1, "Message can't be empty").max(1000),
});

export const createChatRoomSchema = z.object({
  type: z.enum(["SUPPORT", "ORDER_DELIVERY", "ADMIN_DELIVERY"]),
  userId: z.string().min(1),
  adminId: z.string().min(1),
  orderId: z.string().optional(),
});

// 🚚 Delivery Assignment - New!
export const assignOrderToDeliverySchema = z.object({
  orderId: z.string().min(1),
  deliveryPersonId: z.string().min(1),
});
