import { auth } from "@/auth";
import { getCart } from "@/lib/actions/cart";
import { redirect } from "next/navigation";
import ShippingAddressForm from "./ShippingAddressForm";
import { ShippingAddress } from "@/types";
import { Metadata } from "next";
import { getUser } from "@/lib/actions/order";

export const metadata: Metadata = {
  title: "Shipping Address",
};

async function ShippingAddressPage() {
  const cart = await getCart();
  const session = await auth();

  if (!cart || cart.items.length === 0) redirect("/cart");

  if (!session) throw new Error("No user");

  const userId = session?.user?.id;
  if (!userId) throw new Error("No user ID");

  const user = await getUser(userId);

  return (
    <>
      <ShippingAddressForm
        address={user.address as ShippingAddress}
        name={user.name as string}
      />
    </>
  );
}

export default ShippingAddressPage;
