import { Card, CardHeader, CardTitle } from "@/components/ui/card";
import Link from "next/link";
import Image from "next/image";
import { getSubcategoriesByCategorySlug } from "@/lib/actions/category";
import { SubCategory } from "@/types";

export default async function CategoryPage(props: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await props.params;

  const subcategories = (await getSubcategoriesByCategorySlug(
    slug
  )) as SubCategory[];

  console.log(subcategories);

  return (
    <div className="p-8">
      <h2 className="h2-bold mb-5">الكتالوج</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 ">
        {subcategories.map((sub) => (
          <Link key={sub.id} href={`/subcategory/${sub.slug}`}>
            <Card className="hover:shadow-lg transition-shadow cursor-pointer overflow-hidden">
              {sub.image && (
                <div className="relative w-full h-40">
                  <Image
                    src={sub.image}
                    alt={sub.name}
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, 33vw"
                    priority
                  />
                </div>
              )}
              <CardHeader>
                <CardTitle className="text-center text-base">
                  {sub.name}
                </CardTitle>
              </CardHeader>
            </Card>
          </Link>
        ))}
      </div>
    </div>
  );
}
