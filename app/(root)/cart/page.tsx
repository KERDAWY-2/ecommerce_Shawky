import CartTable from "./CartTable";

export const metadata = {
  title: "Shopping Cart",
};
async function CartPage() {
  return (
    <div>
      <CartTable />
    </div>
  );
}

export default CartPage;
