import {
  getAllCategories,
  getProductsBySubcategory,
} from "@/lib/actions/Data_Entry/CRUDSProduct";
import { ProductFormProvider } from "./ProductContext";
import SearchSelectors from "./SearchSelectors";
import ProductsTable from "./ProductTable";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { requireAdminEntry } from "@/lib/auth-guard";

export default async function ProductPage({
  searchParams,
}: {
  searchParams: Promise<{ page?: string; subcategoryId?: string }>;
}) {
  await requireAdminEntry();
  const { page, subcategoryId } = await searchParams;
  const currentPage = Number(page) || 1;

  const [cats, { products, productCount }] = await Promise.all([
    getAllCategories(),
    getProductsBySubcategory(currentPage, subcategoryId),
  ]);

  return (
    <ProductFormProvider categories={cats}>
      <div className="space-y-8 p-6">
        <div className="flex justify-between items-center">
          <Link href="/entry/products/create">
            <Button size="lg" variant="default">
              إضافة منتج جديد
            </Button>
          </Link>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-sm border">
          <h1 className="text-2xl font-bold mb-4">البحث عن المنتجات</h1>
          <SearchSelectors />
        </div>

        <div className="bg-white p-6 rounded-lg shadow-sm border">
          <ProductsTable products={products} productsCount={productCount} />
        </div>
      </div>
    </ProductFormProvider>
  );
}
