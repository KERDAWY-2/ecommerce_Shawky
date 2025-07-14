export const APP_NAME = process.env.NEXT_PUBLIC_APP_NAME || "مجموعات شوقي";
export const APP_DESCRIPTION =
  process.env.NEXT_PUBLIC_APP_DESCRIPTION ||
  "A modern ecommerce store built with Next.js";
export const SERVER_URL =
  process.env.NEXT_PUBLIC_SERVER_URL || "http://localhost:3002";

export const PAYMENT_METHODS = ["PayPal", "Stripe", "CashOnDelivery"];

export const DEFAULT_PAYMENT_METHOD = "PayPal";

export const RES_PER_PAGE = 8;

export const USER_ROLES = ["admin", "user", "delivery"];
