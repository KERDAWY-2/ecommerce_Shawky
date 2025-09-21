import {
  getAllBrands,
  getAllCategories,
  getProductForEdit,
} from "@/lib/actions/Data_Entry/CRUDSProduct";
import { ProductFormProvider } from "../../ProductContext";
import CreateProductForm from "../../create/CreateProductForm";
import { requireAdminEntry } from "@/lib/auth-guard";

async function EditProductPage(props: { params: Promise<{ id: string }> }) {
  await requireAdminEntry();
  const { id } = await props.params;

  const [cats, brands, productToEdit] = await Promise.all([
    getAllCategories(),
    getAllBrands(),
    getProductForEdit(id),
  ]);

  return (
    <ProductFormProvider categories={cats} brands={brands}>
      <CreateProductForm productToEdit={productToEdit} />
    </ProductFormProvider>
  );
}

export default EditProductPage;
