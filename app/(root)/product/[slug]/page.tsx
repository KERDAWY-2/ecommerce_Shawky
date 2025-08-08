import { formatCurrency } from "@/lib/utils";
import { notFound } from "next/navigation";
import {
  CheckCircle2,
  RefreshCcw,
  Phone,
  Truck,
  ShieldCheck,
  Clock,
} from "lucide-react";
import { getProductBySlug } from "@/lib/actions/product";
import ProductImages from "@/components/ui/shared/Product/ProductImages";
import { ProductTabs } from "../ProductTabs";
import { getCart } from "@/lib/actions/cart";
import AddToCart from "@/components/AddToCart";

interface Props {
  params: Promise<{ slug: string }>;
}

export default async function ProductPage({ params }: Props) {
  const { slug } = await params;
  const product = await getProductBySlug(slug);
  if (!product) return notFound();
  const cart = await getCart();

  console.log(product);

  return (
    <div className="space-y-20 grid grid-cols-1 md:grid-cols-2 gap-8 px-6">
      {/* LEFT: Product Images */}
      <div className="w-full  rounded-lg flex items-center justify-center">
        <ProductImages images={product.images} />
      </div>

      {/* RIGHT: Product Info */}
      <div className="space-y-5">
        <p className="text-sm text-muted-foreground">{product.name}</p>
        <h1 className="text-2xl font-bold">{product.shortDesc}</h1>
        <p className="text-xs text-muted-foreground">SKU: {product.sku}</p>

        {/* Pricing */}
        <div className="text-lg font-semibold">
          {product.discount && product.salePrice ? (
            <div className="flex gap-2 items-center">
              <span className="line-through text-muted-foreground">
                {formatCurrency(product.price)}
              </span>
              <span className="text-primary">
                {formatCurrency(product.salePrice)}
              </span>
            </div>
          ) : (
            <span>{formatCurrency(product.price)}</span>
          )}
        </div>

        {/* Add to Cart Button */}
        <AddToCart
          cart={cart}
          item={{
            productId: product.id,
            price: product.salesPrice ? product.salesPrice : product.price,
            name: product.name,
            slug: product.slug,
            quantity: 0,
            image: product.images[0],
          }}
        />

        {/* Selling Points */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-7 text-sm mt-6">
          <Feature
            icon={<ShieldCheck className="w-5 h-5 text-yellow-500" />}
            text="منتجات أصلية ١٠٠٪"
          />
          <Feature
            icon={<Truck className="w-5 h-5 text-yellow-500" />}
            text="توصيل سريع لجميع أنحاء الجمهورية"
          />
          <Feature
            icon={<RefreshCcw className="w-5 h-5 text-yellow-500" />}
            text="استرجاع خلال ١٤ يوم"
          />
          <Feature
            icon={<Phone className="w-5 h-5 text-yellow-500" />}
            text="دعم فني على مدار الساعة"
          />
          <Feature
            icon={<CheckCircle2 className="w-5 h-5 text-yellow-500" />}
            text="دفع آمن وسهل"
          />
          <Feature
            icon={<Clock className="w-5 h-5 text-yellow-500" />}
            text="عروض لفترة محدودة"
          />
        </div>

        {/* Tabs */}
        <ProductTabs
          description={product.description}
          attributes={product.attributes}
        />
      </div>
    </div>
  );
}

function Feature({ icon, text }: { icon: React.ReactNode; text: string }) {
  return (
    <div className="flex items-center gap-2">
      {icon}
      <span className="text-[1rem]">{text}</span>
    </div>
  );
}
