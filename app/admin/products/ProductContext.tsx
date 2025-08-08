"use client";

import {
  getAttributesBySubCategoryId,
  getSubcategoriesByCategoryId,
} from "@/lib/actions/Data_Entry/CRUDSProduct";
import type { Filter } from "@/types";
import React, { createContext, useReducer, useContext, ReactNode } from "react";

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
}

type Action =
  | { type: "SET_SUBCATEGORIES"; payload: SubCategory[] }
  | { type: "SET_ATTRIBUTES"; payload: Filter[] };

const createInitialState = (
  categories: Category[],
  brands: Brand[]
): State => ({
  categories,
  brands,
  subcategories: [],
  attributes: [],
});

function reducer(state: State, action: Action): State {
  switch (action.type) {
    case "SET_SUBCATEGORIES":
      return {
        ...state,
        subcategories: action.payload,
        attributes: [], // Clear attributes when subcategories change
      };

    case "SET_ATTRIBUTES":
      return {
        ...state,
        attributes: action.payload,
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
};

const ProductFormContext = createContext<ProductFormContextType | undefined>(
  undefined
);

// ==================
// Provider
// ==================
export function ProductFormProvider({
  children,
  categories,
  brands,
}: {
  children: ReactNode;
  categories: Category[];
  brands: Brand[];
}) {
  const [state, dispatch] = useReducer(
    reducer,
    createInitialState(categories, brands)
  );

  // Fetch subcategories
  const fetchSubcategories = async (categoryId: string) => {
    if (!categoryId) return;

    try {
      const subcats = await getSubcategoriesByCategoryId(categoryId);
      dispatch({ type: "SET_SUBCATEGORIES", payload: subcats });
    } catch (error) {
      console.error("Failed to fetch subcategories:", error);
    }
  };

  // Fetch attributes
  const fetchAttributes = async (subcategoryId: string) => {
    if (!subcategoryId) return;

    try {
      const attrs = await getAttributesBySubCategoryId(subcategoryId);
      dispatch({ type: "SET_ATTRIBUTES", payload: attrs });
    } catch (error) {
      console.error("Failed to fetch attributes:", error);
    }
  };

  return (
    <ProductFormContext.Provider
      value={{
        ...state,
        fetchSubcategories,
        fetchAttributes,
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
