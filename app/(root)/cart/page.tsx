import { getCart } from "@/lib/actions/cart";
import CartTable from "./CartTable";

export const metadata = {
  title: "Shopping Cart",
};
async function CartPage() {
  const cart = await getCart();
  return (
    <div>
      <CartTable cart={cart} />
    </div>
  );
}

export default CartPage;
