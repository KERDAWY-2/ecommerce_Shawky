export type Product = {
  id: string;
  name: string;
  slug: string;
  price: string;
  discount: string | null;
  salePrice: string | null;
  images: string[];
  brandId?: string;
  brand?: {
    id?: string;
    name: string;
  };
};

export type Filter = {
  attributeId: string;
  attributeName: string;
  options: FilterOption[];
};

export type FilterOption = {
  id: string;
  value: string;
  displayName: string;
};

export type SubCategory = {
  id: string;
  name: string;
  slug: string;
  image?: string;
  products: Product[];
  filters: Filter[];
};
