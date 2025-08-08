"use client";

import { getAttributesByCategoryId } from "@/lib/actions/Data_Entry/CRUDSSubcategory";
import { FilterOption } from "@/types";
import {
  ReactNode,
  createContext,
  useContext,
  useReducer,
  useCallback,
  Dispatch,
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

type SubCategoryEditData = {
  id: string;
  name: string;
  slug: string;
  categoryId: string;
  attributes: AttributeGroup[];
  selectedFilters: Record<string, string[]>;
  image: string | null;
};

interface State {
  categoryId: string;
  attributes: AttributeGroup[];
  filters: Record<string, string[]>;
  categories: Category[];
  editSubCategory: SubCategoryEditData | undefined;
  isLoading: boolean;
  error: string | null;
}

// --- Action Types ---
export type Action =
  | { type: "SET_CATEGORY_ID"; payload: string }
  | { type: "SET_ATTRIBUTES"; payload: AttributeGroup[] }
  | { type: "SET_FILTERS"; payload: Record<string, string[]> }
  | {
      type: "UPDATE_FILTERS";
      payload: (prev: Record<string, string[]>) => Record<string, string[]>;
    }
  | { type: "SET_LOADING"; payload: boolean }
  | { type: "SET_ERROR"; payload: string | null }
  | { type: "RESET_FILTERS" };

// --- Reducer ---
export function subCategoryReducer(state: State, action: Action): State {
  switch (action.type) {
    case "SET_CATEGORY_ID":
      return {
        ...state,
        categoryId: action.payload,
      };

    case "SET_ATTRIBUTES":
      return {
        ...state,
        attributes: action.payload,
        isLoading: false,
        error: null,
      };

    case "SET_FILTERS":
      return {
        ...state,
        filters: action.payload,
      };

    case "UPDATE_FILTERS":
      return {
        ...state,
        filters: action.payload(state.filters),
      };

    case "SET_LOADING":
      return {
        ...state,
        isLoading: action.payload,
      };

    case "SET_ERROR":
      return {
        ...state,
        error: action.payload,
        isLoading: false,
      };

    case "RESET_FILTERS":
      return {
        ...state,
        filters: {},
      };

    default:
      return state;
  }
}

// --- Context Interface ---
interface ContextType {
  state: State;
  dispatch: Dispatch<Action>;
  fetchAttributes: () => void;
}

// --- Initial State ---
const createInitialState = (
  initialCategories: Category[],
  editSubCategoryData?: SubCategoryEditData
): State => ({
  categoryId: editSubCategoryData?.categoryId ?? "",
  attributes: editSubCategoryData?.attributes ?? [],
  filters: editSubCategoryData?.selectedFilters ?? {},
  categories: initialCategories,
  isLoading: false,
  error: null,
  editSubCategory: editSubCategoryData,
});

// --- Context Setup ---
const SubCategoryFormContext = createContext<ContextType | undefined>(
  undefined
);

export function SubCategoryFormProvider({
  children,
  initialCategories = [],
  initialEditData,
}: {
  children: ReactNode;
  initialCategories: Category[];
  initialEditData?: SubCategoryEditData;
}) {
  const [state, dispatch] = useReducer(
    subCategoryReducer,
    createInitialState(initialCategories, initialEditData)
  );

  const fetchAttributes = useCallback(async () => {
    if (!state.categoryId) return;

    try {
      dispatch({ type: "SET_LOADING", payload: true });

      dispatch({ type: "SET_ERROR", payload: null });

      const attrs = await getAttributesByCategoryId(state.categoryId);

      dispatch({ type: "SET_ATTRIBUTES", payload: attrs });
    } catch (error) {
      //
      const errorMessage =
        error instanceof Error ? error.message : "Failed to fetch attributes";
      //
      dispatch({ type: "SET_ERROR", payload: errorMessage });
    }
  }, [state.categoryId]);

  return (
    <SubCategoryFormContext.Provider
      value={{ state, dispatch, fetchAttributes }}
    >
      {children}
    </SubCategoryFormContext.Provider>
  );
}

// --- Custom Hook ---
export function useSubCategoryFormContext() {
  const context = useContext(SubCategoryFormContext);
  if (!context) {
    throw new Error(
      "useSubCategoryFormContext must be used inside SubCategoryFormProvider"
    );
  }
  return context;
}
