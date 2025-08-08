// import { getProductForEdit } from "@/lib/actions/Data_Entry/CRUDSProduct";
import Link from "next/link";

async function ProductsPage() {
  // const product = await getProductForEdit(
  //   "035895ca-2a66-45f1-96d3-73862a0ebce2"
  // );
  // console.log(product);
  return (
    <div>
      <p>All Products and link to create page</p>
      <Link href="/admin/products/create">Go to Create</Link>
    </div>
  );
}

export default ProductsPage;
