import { requireAdminEntry } from "@/lib/auth-guard";
import CategoryForm from "../CategoryForm";
import { getAllAttributes } from "@/lib/actions/Data_Entry/CRUDSCategory";

async function CreateCategoryPage() {
  await requireAdminEntry();
  const attributes = await getAllAttributes();
  return (
    <>
      <CategoryForm attributes={attributes} />
    </>
  );
}

export default CreateCategoryPage;
