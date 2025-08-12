// import { prisma } from "@/lib/db";
import { prisma } from "@/db/prisma";
import SubCategoryForm from "../SubCategoryForm";
import { SubCategoryFormProvider } from "../SubcategoryContext";

export default async function CreateSubCategoryPage() {
  const categories = await prisma.category.findMany({
    select: { id: true, name: true },
  });

  return (
    <SubCategoryFormProvider initialCategories={categories}>
      <SubCategoryForm />
    </SubCategoryFormProvider>
  );
}
