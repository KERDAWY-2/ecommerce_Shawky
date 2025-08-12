import Pagination from "@/components/Pagination";
import { getAllAdminOrders } from "@/lib/actions/order";
import { Metadata } from "next";
import OrdersList from "./OrdersList";
import { requireRole } from "@/lib/auth-guard";

export const metadata: Metadata = {
  title: "Admin Orders",
};

async function AdminOrdersPage(props: {
  searchParams: Promise<{ page: string; query: string }>;
}) {
  await requireRole("ADMIN");
  const { page } = await props.searchParams;
  const { query } = await props.searchParams;

  const { orders = [], ordersCount } = await getAllAdminOrders(
    +page || 1,
    query
  );

  return (
    <>
      <OrdersList orders={orders} query={query} />
      <Pagination count={ordersCount!} />
    </>
  );
}

export default AdminOrdersPage;
