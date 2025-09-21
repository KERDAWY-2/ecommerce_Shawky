// import { prisma } from "@/lib/db";
import { prisma } from "@/db/prisma";
import { SubCategoryFormProvider } from "../../SubcategoryContext";
import SubCategoryForm from "../../SubCategoryForm";
import { getSubCategoryForEdit } from "@/lib/actions/Data_Entry/CRUDSSubcategory";
import { requireAdminEntry } from "@/lib/auth-guard";

export default async function EditSubCategoryPage(props: {
  params: Promise<{ id: string }>;
}) {
  await requireAdminEntry();
  const { id } = await props.params;
  const categories = await prisma.category.findMany({
    select: { id: true, name: true },
  });

  const subCategoryToEdit = await getSubCategoryForEdit(id);

  return (
    <SubCategoryFormProvider
      initialCategories={categories}
      initialEditData={subCategoryToEdit}
    >
      <SubCategoryForm />
    </SubCategoryFormProvider>
  );
}
