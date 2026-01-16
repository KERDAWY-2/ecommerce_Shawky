import Link from "next/link";
import { prisma } from "@/db/prisma";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { redirect } from "next/navigation";
import { getSubcategoriesByCategoryId } from "@/lib/actions/Data_Entry/CRUDSSubcategory";
import { requireAdminEntry } from "@/lib/auth-guard";

async function handleSubmit(formData: FormData) {
  "use server";

  const selectedCategoryId = formData.get("categoryId") as string;

  if (!selectedCategoryId) return;
  return redirect(`/entry/subcategories?categoryId=${selectedCategoryId}`);
}

interface SubCategory {
  id: string;
  name: string;
  slug: string;
  createdAt: Date;
  category: {
    name: string;
  };
}

export default async function SubcategoriesPage(props: {
  searchParams: Promise<{ categoryId: string }>;
}) {
  await requireAdminEntry();
  const categories = await prisma.category.findMany({
    select: { id: true, name: true },
  });

  const { categoryId } = await props.searchParams;

  const selectedCategoryId = categoryId ?? "";

  const subcategories = selectedCategoryId
    ? await getSubcategoriesByCategoryId(selectedCategoryId)
    : [];

  return (
    <div className="space-y-6">
      <Link href="/entry/subcategories/create">
        <Button size="lg" variant="default">
          انشاء فئة فرعية
        </Button>
      </Link>
      <Card>
        <CardHeader>
          <CardTitle>ابدأ بعرض الفئات الفرعية حسب الفئة الرئيسية</CardTitle>
        </CardHeader>
        <CardContent>
          <form action={handleSubmit} className="flex items-center gap-4">
            <div className="relative w-[300px]">
              <Select name="categoryId" defaultValue={selectedCategoryId}>
                <SelectTrigger>
                  <SelectValue placeholder="اختر فئة رئيسية" />
                </SelectTrigger>
                <SelectContent>
                  {categories.map((cat) => (
                    <SelectItem key={cat.id} value={cat.id}>
                      {cat.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <Button type="submit">بحث</Button>
          </form>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>الفئات الفرعية</CardTitle>
        </CardHeader>
        <CardContent>
          {subcategories.length === 0 ? (
            <p className="text-muted-foreground text-sm">
              لا توجد فئات فرعية لعرضها
            </p>
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="text-right">الاسم</TableHead>
                  <TableHead className="text-right">Slug</TableHead>
                  <TableHead className="text-right">الفئة الرئيسية</TableHead>

                  <TableHead className="text-right">الإجراءات</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {subcategories.map((sub: SubCategory) => (
                  <TableRow key={sub.id}>
                    <TableCell>{sub.name}</TableCell>
                    <TableCell>{sub.slug}</TableCell>
                    <TableCell>{sub.category.name}</TableCell>
                    <TableCell>
                      <Link href={`/entry/subcategories/edit/${sub.id}`}>
                        <Button size="sm" variant="outline">
                          تعديل
                        </Button>
                      </Link>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
