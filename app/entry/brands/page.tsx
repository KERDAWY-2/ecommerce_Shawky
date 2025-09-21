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
import { Brand } from "@/types";
import { prisma } from "@/db/prisma";
import { requireAdminEntry } from "@/lib/auth-guard";

export default async function BrandPage() {
  await requireAdminEntry();
  const brands = (await prisma.brand.findMany({
    select: {
      id: true,
      name: true,
      logo: true,
    },
  })) as Brand[];
  return (
    <>
      <Link href="/entry/brands/create">
        <Button size="lg" variant="default">
          انشاء قسم
        </Button>
      </Link>
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead className="text-right">الاسم</TableHead>
            <TableHead className="text-right">logo</TableHead>
            <TableHead className="text-right">إجراءات</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {brands.map((brand) => (
            <TableRow key={brand.name}>
              <TableCell>{brand.name}</TableCell>
              <TableCell>
                {brand.logo ? (
                  <Image
                    src={brand.logo}
                    alt="صورة"
                    className="rounded-md object-cover"
                    width={50}
                    height={50}
                  />
                ) : (
                  <span className="text-muted-foreground">بدون صورة</span>
                )}
              </TableCell>
              <TableCell>
                <Link href={`/entry/brands/edit/${brand.id}`}>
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
