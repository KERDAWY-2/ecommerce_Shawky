import Link from "next/link";

function ProductsPage() {
  return (
    <div>
      <p>All Products and link to create page</p>
      <Link href="/admin/products/create">Go to Create</Link>
    </div>
  );
}

export default ProductsPage;
