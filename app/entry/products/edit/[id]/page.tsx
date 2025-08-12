import {
  getAllBrands,
  getAllCategories,
  getProductForEdit,
} from "@/lib/actions/Data_Entry/CRUDSProduct";
import { ProductFormProvider } from "../../ProductContext";
import CreateProductForm from "../../create/CreateProductForm";

async function EditProductPage(props: { params: Promise<{ id: string }> }) {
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
