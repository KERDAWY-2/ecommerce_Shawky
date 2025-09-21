import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import Image from "next/image";
import { getAllCategoriesWithAttributes } from "@/lib/actions/Data_Entry/CRUDSCategory";
import { Category } from "@/types";
import { requireAdminEntry } from "@/lib/auth-guard";

export default async function CategoryPage() {
  await requireAdminEntry();
  const categories = await getAllCategoriesWithAttributes();
  return (
    <>
      <Link href="/entry/categories/create">
        <Button size="lg" variant="default">
          انشاء قسم
        </Button>
      </Link>
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead className="text-right">الاسم</TableHead>
            <TableHead className="text-right">الصورة</TableHead>
            <TableHead className="text-right">عدد السمات</TableHead>
            <TableHead className="text-right">إجراءات</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {categories.map((category: Category) => (
            <TableRow key={category.id}>
              <TableCell>{category.name}</TableCell>
              <TableCell>{category.slug}</TableCell>
              <TableCell>
                {category.image ? (
                  <Image
                    src={category.image}
                    alt="صورة"
                    className="rounded-md object-cover"
                    width={50}
                    height={50}
                  />
                ) : (
                  <span className="text-muted-foreground">بدون صورة</span>
                )}
              </TableCell>
              <TableCell>{category.attributes?.length}</TableCell>
              <TableCell>
                <Link href={`/entry/categories/edit/${category.id}`}>
                  <Button size="sm" variant="outline">
                    تعديل
                  </Button>
                </Link>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </>
  );
}
