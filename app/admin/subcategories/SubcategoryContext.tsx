// context/subCategoryFormContext.tsx
"use client";

import { getAttributesByCategoryId } from "@/lib/actions/CreateSubcategory";
import { FilterOption } from "@/types";
import {
  ReactNode,
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";

// --- Types ---
interface AttributeGroup {
  attributeId: string;
  attributeName: string;
  options: FilterOption[];
}

interface Category {
  id: string;
  name: string;
}

interface ContextType {
  categoryId: string;
  setCategoryId: (id: string) => void;

  attributes: AttributeGroup[];
  filters: Record<string, string[]>;
  setFilters: (
    value:
      | Record<string, string[]>
      | ((prev: Record<string, string[]>) => Record<string, string[]>)
  ) => void;

  fetchAttributes: () => void;

  categories: Category[]; // ✅ Added
  setCategories: (cats: Category[]) => void; // ✅ Added
}

// --- Context Setup ---
const SubCategoryFormContext = createContext<ContextType | undefined>(
  undefined
);

export function SubCategoryFormProvider({
  children,
  initialCategories = [],
}: {
  children: ReactNode;
  initialCategories: Category[]; // ✅ pass from server component
}) {
  const [categoryId, setCategoryId] = useState("");
  const [attributes, setAttributes] = useState<AttributeGroup[]>([]);

  const [filters, setFilters] = useState<Record<string, string[]>>({});

  const [categories, setCategories] = useState<Category[]>(initialCategories); // ✅

  const fetchAttributes = useCallback(async () => {
    if (!categoryId) return;
    const attrs = await getAttributesByCategoryId(categoryId);
    setAttributes(attrs);
  }, [categoryId]);

  useEffect(() => {
    fetchAttributes();
  }, [fetchAttributes]);

  return (
    <SubCategoryFormContext.Provider
      value={{
        categoryId,
        setCategoryId,
        attributes,
        filters,
        setFilters,
        fetchAttributes,
        categories,
        setCategories,
      }}
    >
      {children}
    </SubCategoryFormContext.Provider>
  );
}

export function useSubCategoryFormContext() {
  const context = useContext(SubCategoryFormContext);
  if (!context)
    throw new Error(
      "useSubCategoryFormContext must be used inside SubCategoryFormProvider"
    );
  return context;
}
