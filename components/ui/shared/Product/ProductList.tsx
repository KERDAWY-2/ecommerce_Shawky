import { Product } from "@/types";
import ProductCard from "./ProductCard";

function ProductList({
  products,
  title,
  limit,
  queries,
}: {
  products: Product[];
  title?: string;
  limit?: number;
  queries?: string[];
}) {
  const limitedProducts = limit ? products.slice(0, limit) : products;
  return (
    <div>
      <h2 className="h2-bold mb-4">{title}</h2>
      {queries && queries.length > 0 && (
        <p className="text-muted-foreground text-sm mb-4">
          Based on your search:&nbsp;
          {queries.map((q, i) => (
            <span key={i} className="italic">
              “{q}”{i < queries.length - 1 && ", "}
            </span>
          ))}
        </p>
      )}
      {!(limitedProducts.length > 0) ? (
        <div>
          <p>No products found</p>
        </div>
      ) : (
        <div
          className="grid grid-cols-1 sm:grid-cols-2
          md:grid-cols-3 lg:grid-cols-4
          gap-3 place-items-center
          "
        >
          {limitedProducts.map((product: Product) => (
            <ProductCard key={product.slug} product={product} />
          ))}
        </div>
      )}
    </div>
  );
}

export default ProductList;
