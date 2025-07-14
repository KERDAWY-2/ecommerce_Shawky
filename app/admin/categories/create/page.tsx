import { getAllAttributes } from "@/lib/actions/CreateCategory";
import CreateCategoryForm from "./CreateCategoryForm";

async function CreateCategoryPage() {
  const attributes = await getAllAttributes();
  return (
    <>
      <CreateCategoryForm attributes={attributes} />
    </>
  );
}

export default CreateCategoryPage;
