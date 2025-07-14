import Link from "next/link";
import { Card, CardContent, CardHeader } from "../../card";
import Image from "next/image";
import ProductPrice from "./ProductPrice";
import { Product } from "@/types";
import StarRating from "@/components/StarRating";

function ProductCard({ product }: { product: Product }) {
  return (
    <Card className="w-full max-w-sm ">
      <CardHeader>
        <Link href={`product/${product.slug}`}>
          <Image
            src={product.images[0]}
            height={300}
            width={300}
            alt="product"
            priority={true}
          />
        </Link>
      </CardHeader>
      <CardContent className="flex flex-col gap-1">
        <div className="text-xs">{product.brand}</div>
        <Link href={`product/${product.slug}`}>
          <h2 className="text-sm font-medium">{product.name}</h2>
        </Link>
        <div className="flex-between gap-4">
          <StarRating initialRating={+product.rating} readonly />
          {product.stock > 0 ? (
            <ProductPrice value={+product.price} />
          ) : (
            <p className="text-destructive">Out Of Stock</p>
          )}
        </div>
      </CardContent>
    </Card>
  );
}

export default ProductCard;
