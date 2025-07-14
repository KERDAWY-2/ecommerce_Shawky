import Link from "next/link";

function CategoriesPage() {
  return (
    <div>
      <p>All Categories and link to create page</p>
      <Link href="/admin/categories/create">Go to Create</Link>
    </div>
  );
}

export default CategoriesPage;
