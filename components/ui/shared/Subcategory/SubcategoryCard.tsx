import Link from "next/link";
import Image from "next/image";

interface Subcategory {
  id: string;
  name: string;
  slug: string;
  image?: string;
}

interface SubcategoryCardProps {
  subcategory: Subcategory;
}

export default function SubcategoryCard({ subcategory }: SubcategoryCardProps) {
  return (
    <Link
      href={`/subcategory/${subcategory.slug}`}
      className="group block bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300 overflow-hidden"
    >
      <div className="aspect-[4/3] relative overflow-hidden">
        {" "}
        {/* Changed from aspect-square */}
        <Image
          src={subcategory.image!}
          alt={subcategory.name}
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-300"
        />
      </div>
      <div className="p-4">
        <h3 className="text-lg font-semibold text-gray-900 text-center transition-colors duration-200">
          {subcategory.name}
        </h3>
      </div>
    </Link>
  );
}
