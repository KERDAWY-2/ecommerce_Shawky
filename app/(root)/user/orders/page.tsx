import Pagination from "@/components/Pagination";
import { getUserOrders } from "@/lib/actions/order";
import { Metadata } from "next";
import OrdersList from "./OrderList";

export const metadata: Metadata = {
  title: "User Orders",
};

async function UserOrdersPage(props: {
  searchParams: Promise<{ page: string }>;
}) {
  //   await requireRole("User");
  const { page } = await props.searchParams;

  const { orders = [], ordersCount } = await getUserOrders(+page || 1);

  return (
    <>
      <OrdersList orders={orders} />
      <Pagination count={ordersCount!} />
    </>
  );
}

export default UserOrdersPage;
