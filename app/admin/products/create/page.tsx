import { ProductFormProvider } from "../ProductContext";
import CreateProductForm from "./CreateProductForm";

export default async function Page() {
  return (
    <ProductFormProvider>
      <CreateProductForm />{" "}
    </ProductFormProvider>
  );
}
