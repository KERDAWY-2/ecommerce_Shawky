import { prisma } from "@/db/prisma";
import BrandForm from "../../BrandForm";
import { Brand } from "@/types";
import { requireAdminEntry } from "@/lib/auth-guard";

async function EditBrandPage({ params }: { params: Promise<{ id: string }> }) {
  await requireAdminEntry();
  const { id } = await params;
  const brand = (await prisma.brand.findFirst({
    where: { id },
    select: {
      id: true,
      name: true,
      slug: true,
      logo: true,
      banner: true,
    },
  })) as Brand;
  return (
    <>
      <BrandForm brandtToEdit={brand} />
    </>
  );
}

export default EditBrandPage;
