import { requireAdminEntry } from "@/lib/auth-guard";
import CategoryForm from "../CategoryForm";

async function CreateCategoryPage() {
  await requireAdminEntry();
  return (
    <>
      <CategoryForm />
    </>
  );
}

export default CreateCategoryPage;
