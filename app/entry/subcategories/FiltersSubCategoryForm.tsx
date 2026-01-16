"use client";

import { Checkbox } from "@/components/ui/checkbox";
import { AddOptionButton } from "./AddOptionButton";
import { useSubCategoryFormContext } from "./SubcategoryContext";

export function FiltersSubCategoryForm() {
  const { state, dispatch } = useSubCategoryFormContext();
  const { attributes, filters } = state;
  console.log(attributes);
  const toggleOption = (attrId: string, optionId: string) => {
    dispatch({
      type: "UPDATE_FILTERS",
      payload: (prev) => {
        const selected = prev[attrId] || [];

        const updated = selected.includes(optionId)
          ? selected.filter((id) => id !== optionId)
          : [...selected, optionId];

        return { ...prev, [attrId]: updated };
      },
    });
  };

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-6">
      {attributes.map((attr) => (
        <div key={attr.attributeId} className="p-4 border rounded space-y-2">
          <div className="flex justify-between items-center mb-2">
            <span className="font-semibold text-sm">{attr.attributeName}</span>
            <AddOptionButton attributeId={attr.attributeId} />
          </div>

          {attr.options.map((opt) => (
            <div key={opt.id} className="flex items-center gap-2">
              <Checkbox
                checked={filters[attr.attributeId]?.includes(opt.id) || false}
                onCheckedChange={() => toggleOption(attr.attributeId, opt.id)}
              />
              <label className="text-sm">{opt.displayName}</label>
            </div>
          ))}
        </div>
      ))}
    </div>
  );
}
