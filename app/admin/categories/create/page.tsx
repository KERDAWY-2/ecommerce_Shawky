import CategoryForm from "../CategoryForm";
import { getAllAttributes } from "@/lib/actions/Data_Entry/CRUDSCategory";

async function CreateCategoryPage() {
  const attributes = await getAllAttributes();
  return (
    <>
      <CategoryForm attributes={attributes} />
    </>
  );
}

export default CreateCategoryPage;
