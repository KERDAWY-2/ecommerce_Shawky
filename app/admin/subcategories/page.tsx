import Link from "next/link";

function SubcategoriesPage() {
  return (
    <div>
      <p>All subcategories and link to create page</p>
      <Link href="/admin/subcategories/create">Go to Create</Link>
    </div>
  );
}

export default SubcategoriesPage;
