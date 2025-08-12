import { z } from "zod";
import { productSchema, shippingAddressSchema } from "./lib/validators";

// export type Product = {
//   id: string;
//   name: string;
//   slug: string;
//   price: string;
//   discount: string | null;
//   salePrice: string | null;
//   images: string[];
//   brandId?: string;
//   brand?: {
//     id?: string;
//     name: string;
//   };
// };

export type FilterOption = {
  id: string;
  value: string;
  displayName: string;
};

export type Filter = {
  attributeId: string;
  attributeName: string;
  options: FilterOption[];
};

export type SubCategory = {
  id: string;
  name: string;
  slug: string;
  image?: string;
  products: Product[];
  filters?: Filter[];
};

export type Category = {
  id: string;
  name: string;
  slug: string;
  image?: string;
  subCategories?: SubCategory[];
  attributes?: {
    id: string;
    name: string;
  }[];
};

export type Product = z.infer<typeof productSchema>;

// Cart Item type - represents a product in the cart with quantity
export type CartItem = {
  productId: string;
  name: string;
  slug: string;
  quantity: number;
  image: string;
  price: number;
};

export type Cart = {
  items: CartItem[];
  totalItemsPrice: number;
  sessionCartId: string;
  userId?: string | null;
};

export type Order = {
  id: string;
  userId: string;
  phoneNumber: string;
  totalPrice: number;
  isPaid: boolean;
  paidAt?: Date;
  isDelivered: boolean;
  deliveredAt?: Date;
  createdAt: Date;
  shippingAddress?: ShippingAddress;
  orderItems: OrderItem[];
  user?: {
    name: string;
    phoneNumber: string;
  };
};

export type OrderItem = {
  orderId: string;
  productId: string;
  quantity: number;
  price: number;
  name: string;
  slug: string;
  image: string;
};

export type ShippingAddress = z.infer<typeof shippingAddressSchema>;

export type Brand = {
  id: string;
  name: string;
  slug: string;
  logo: string;
  banner?: string;
  createdAt?: Date;
};
