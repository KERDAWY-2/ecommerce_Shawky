"use client";

import {
  getAllBrands,
  getAllCategories,
  getAttributesBySubCategoryId,
  getSubcategoriesByCategoryId,
} from "@/lib/actions/CreateProduct";
import type { Filter } from "@/types";
import React, {
  createContext,
  useReducer,
  useContext,
  useEffect,
  ReactNode,
  Dispatch,
} from "react";

// ==================
// Types
// ==================
type Category = { id: string; name: string };
type Brand = { id: string; name: string };
type SubCategory = { id: string; name: string };

interface SelectedState {
  categoryId: string;
  subcategoryId: string;
  brandId: string;
}

interface State {
  categories: Category[];
  brands: Brand[];
  subcategories: SubCategory[];
  attributes: Filter[];
  selected: SelectedState;
}

type Action =
  | { type: "SET_CATEGORIES"; payload: Category[] }
  | { type: "SET_BRANDS"; payload: Brand[] }
  | { type: "SET_SUBCATEGORIES"; payload: SubCategory[] }
  | { type: "SET_ATTRIBUTES"; payload: Filter[] }
  | { type: "SET_SELECTED_CATEGORY"; payload: string }
  | { type: "SET_SELECTED_SUBCATEGORY"; payload: string }
  | { type: "SET_SELECTED_BRAND"; payload: string };

// ==================
// Reducer
// ==================
const initialState: State = {
  categories: [],
  brands: [],
  subcategories: [],
  attributes: [],
  selected: {
    categoryId: "",
    subcategoryId: "",
    brandId: "",
  },
};

function reducer(state: State, action: Action): State {
  switch (action.type) {
    case "SET_CATEGORIES":
      return { ...state, categories: action.payload };
    case "SET_BRANDS":
      return { ...state, brands: action.payload };
    case "SET_SUBCATEGORIES":
      return { ...state, subcategories: action.payload };
    case "SET_ATTRIBUTES":
      return { ...state, attributes: action.payload };
    case "SET_SELECTED_CATEGORY":
      return {
        ...state,
        selected: {
          ...state.selected,
          categoryId: action.payload,
          subcategoryId: "",
        },
        attributes: [], // reset attributes if category changes
        subcategories: [],
      };
    case "SET_SELECTED_SUBCATEGORY":
      return {
        ...state,
        selected: { ...state.selected, subcategoryId: action.payload },
        attributes: [],
      };
    case "SET_SELECTED_BRAND":
      return {
        ...state,
        selected: { ...state.selected, brandId: action.payload },
      };
    default:
      return state;
  }
}

// ==================
// Context
// ==================
type ProductFormContextType = State & {
  dispatch: Dispatch<Action>;
};

const ProductFormContext = createContext<ProductFormContextType | undefined>(
  undefined
);

// ==================
// Provider
// ==================
export function ProductFormProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(reducer, initialState);

  // Fetch categories & brands initially
  useEffect(() => {
    async function fetchInitialData() {
      const [cats, brands] = await Promise.all([
        getAllCategories(),
        getAllBrands(),
      ]);
      dispatch({ type: "SET_CATEGORIES", payload: cats });
      dispatch({ type: "SET_BRANDS", payload: brands });
    }
    fetchInitialData();
  }, []);

  // Auto-fetch subcategories when category changes
  useEffect(() => {
    async function fetchSubcategories() {
      if (!state.selected.categoryId) return;
      const subcats = await getSubcategoriesByCategoryId(
        state.selected.categoryId
      );
      dispatch({ type: "SET_SUBCATEGORIES", payload: subcats });
    }
    fetchSubcategories();
  }, [state.selected.categoryId]);

  // Auto-fetch attributes when subcategory changes
  useEffect(() => {
    async function fetchAttributes() {
      if (!state.selected.subcategoryId) return;
      const attrs = await getAttributesBySubCategoryId(
        state.selected.subcategoryId
      );
      dispatch({ type: "SET_ATTRIBUTES", payload: attrs });
    }
    fetchAttributes();
  }, [state.selected.subcategoryId]);

  return (
    <ProductFormContext.Provider value={{ ...state, dispatch }}>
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
