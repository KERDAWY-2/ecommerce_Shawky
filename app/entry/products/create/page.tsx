import {
  getAllBrands,
  getAllCategories,
} from "@/lib/actions/Data_Entry/CRUDSProduct";
import { ProductFormProvider } from "../ProductContext";
import CreateProductForm from "./CreateProductForm";
import { requireAdminEntry } from "@/lib/auth-guard";

export default async function CreateProductPage() {
  await requireAdminEntry();
  const [cats, brands] = await Promise.all([
    getAllCategories(),
    getAllBrands(),
  ]);

  return (
    <ProductFormProvider categories={cats} brands={brands}>
      <CreateProductForm />
    </ProductFormProvider>
  );
}
