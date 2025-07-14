// import { prisma } from "@/lib/db";
import { prisma } from "@/db/prisma";
import CreateSubCategoryForm from "./CreateSubCategoryForm";
import { SubCategoryFormProvider } from "../SubcategoryContext";

export default async function Page() {
  const categories = await prisma.category.findMany({
    select: { id: true, name: true },
  });

  return (
    <SubCategoryFormProvider initialCategories={categories}>
      <CreateSubCategoryForm />
    </SubCategoryFormProvider>
  );
}
