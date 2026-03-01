import { getCategoryForEdit } from "@/lib/actions/Data_Entry/CRUDSCategory";
import CategoryForm from "../../CategoryForm";
import { requireAdminEntry } from "@/lib/auth-guard";

async function EditCategoryPage(props: { params: Promise<{ id: string }> }) {
  await requireAdminEntry();
  const { id } = await props.params;

  const category = await getCategoryForEdit(id);

  if (!category) return <div>الفئة غير موجودة</div>;

  return (
    <CategoryForm
      category={{
        id: category.id,
        name: category.name,
        slug: category.slug,
        image: category.image,
        existingToEditAttributes: category.existingToEditAttributes,
      }}
    />
  );
}

export default EditCategoryPage;
