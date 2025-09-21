"use client";

import {
  getAttributesBySubCategoryId,
  getSubcategoriesByCategoryId,
} from "@/lib/actions/Data_Entry/CRUDSProduct";
import type { Filter, Product } from "@/types";
import React, {
  createContext,
  useReducer,
  useContext,
  ReactNode,
  useCallback,
} from "react";

// ==================
// Types
// ==================
type Category = { id: string; name: string };
type Brand = { id: string; name: string };
type SubCategory = { id: string; name: string };

interface State {
  categories: Category[];
  brands: Brand[];
  subcategories: SubCategory[];
  attributes: Filter[];
  products: Product[];
  productCount: number;
}

type Action =
  | { type: "SET_SUBCATEGORIES"; payload: SubCategory[] }
  | { type: "SET_ATTRIBUTES"; payload: Filter[] }
  | { type: "CLEAR_PRODUCTS" }
  | { type: "CLEAR_ATTRIBUTES" };

const createInitialState = (
  categories: Category[],
  brands: Brand[]
): State => ({
  categories: categories || [],
  brands: brands || [],
  subcategories: [],
  attributes: [],
  products: [],
  productCount: 0,
});

function reducer(state: State, action: Action): State {
  switch (action.type) {
    case "SET_SUBCATEGORIES":
      return {
        ...state,
        subcategories: action.payload,
        attributes: [], // Clear attributes when subcategories change
        products: [], // Clear products when subcategories change
        productCount: 0, // Clear product count
      };

    case "SET_ATTRIBUTES":
      return {
        ...state,
        attributes: action.payload,
      };

    case "CLEAR_PRODUCTS":
      return {
        ...state,
        products: [],
        productCount: 0,
      };

    case "CLEAR_ATTRIBUTES":
      return {
        ...state,
        attributes: [],
      };

    default:
      return state;
  }
}

// ==================
// Context
// ==================
type ProductFormContextType = State & {
  fetchSubcategories: (categoryId: string) => Promise<void>;
  fetchAttributes: (subcategoryId: string) => Promise<void>;
  clearProducts: () => void;
  clearAttributes: () => void;
};

const ProductFormContext = createContext<ProductFormContextType | undefined>(
  undefined
);

// ==================
// Provider
// ==================
export function ProductFormProvider({
  children,
  categories = [],
  brands = [],
}: {
  children: ReactNode;
  categories?: Category[];
  brands?: Brand[];
}) {
  const [state, dispatch] = useReducer(
    reducer,
    createInitialState(categories, brands)
  );

  // Fetch subcategories (memoized)
  const fetchSubcategories = useCallback(async (categoryId: string) => {
    if (!categoryId) return;

    try {
      const subcats = await getSubcategoriesByCategoryId(categoryId);
      dispatch({ type: "SET_SUBCATEGORIES", payload: subcats });
    } catch (error) {
      console.error("Failed to fetch subcategories:", error);
    }
  }, []);

  // Fetch attributes (memoized)
  const fetchAttributes = useCallback(async (subcategoryId: string) => {
    if (!subcategoryId) return;

    try {
      const attrs = await getAttributesBySubCategoryId(subcategoryId);
      dispatch({ type: "SET_ATTRIBUTES", payload: attrs });
    } catch (error) {
      console.error("Failed to fetch attributes:", error);
    }
  }, []);

  // Clear products
  const clearProducts = useCallback(() => {
    dispatch({ type: "CLEAR_PRODUCTS" });
  }, []);

  // Clear attributes
  const clearAttributes = useCallback(() => {
    dispatch({ type: "CLEAR_ATTRIBUTES" });
  }, []);

  return (
    <ProductFormContext.Provider
      value={{
        ...state,
        fetchSubcategories,
        fetchAttributes,
        clearProducts,
        clearAttributes,
      }}
    >
      {children}
    </ProductFormContext.Provider>
  );
}

// ==================
// Hook
// ==================
export function useProductFormContext() {
  const ctx = useContext(ProductFormContext);
  if (!ctx) {
    throw new Error("useProductFormContext must be used within Provider");
  }
  return ctx;
}
