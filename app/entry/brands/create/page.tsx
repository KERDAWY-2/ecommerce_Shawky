import { requireAdminEntry } from "@/lib/auth-guard";
import BrandForm from "../BrandForm";

async function CreateBrandPage() {
  await requireAdminEntry();
  return (
    <>
      <BrandForm />
    </>
  );
}

export default CreateBrandPage;
