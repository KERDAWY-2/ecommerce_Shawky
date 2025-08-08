/**
 * 🧩 FilterCheckbox Component (with Filters URL Handling)
 * =======================================================
 *
 * This is a reusable component that renders a single filter (e.g. color, brand, price)
 * with multiple checkbox options. It interacts with URL searchParams to make filters
 * sharable and persistent across page reloads.
 *
 * -------------------------------------------------------
 * 1️⃣ Shape of the `filter` prop (passed to the component):
 * -------------------------------------------------------
 * {
 *   attributeId: "234-rtf943d04",                   // Unique identifier for the filter group
 *   attributeName: "اللون",                 // Display name for UI
 *   options: [
 *     { id: "red-id", value: "red", displayName: "أحمر" },
 *     { id: "green-id", value: "green", displayName: "أخضر" },
 *     { id: "yellow-id", value: "yellow", displayName: "أصفر" },
 *   ]
 * }
 *
 * ----------------------------------------------------------
 * 2️⃣ Shape of the query param ?filters (handled via URL):
 * ----------------------------------------------------------
 * - All filters are grouped into a single query param `filters`
 * - This param is a JSON stringified object:
 *
 * Example:
 * ?filters={"color":["red","green"],"brand":["adidas"],"price":["0-100"]}
 *
 * ---------------------------------------------
 * 3️⃣ `parseFilters(searchParams: URLSearchParams)`:
 * ---------------------------------------------
 * - Reads the current filters from the URL
 * - Parses the JSON string from `filters` key
 * - Returns an object like:
 *
 * {
 *   color: ["red", "green"],
 *   brand: ["adidas"],
 *   price: ["0-100"]
 * }
 *
 * ------------------------------------------------------
 * 4️⃣ `updateFiltersInUrl(filters: Record<string, string[]>, router)`:
 * ------------------------------------------------------
 * - Takes the updated filter object
 * - Stringifies it using `JSON.stringify(...)`
 * - Pushes the new query string to the URL using `router.push(...)`
 *
 * This updates the browser history and makes the filters:
 * ✅ Sharable
 * ✅ Persistent on reload
 * ✅ Sync with UI checkboxes
 *
 * ------------------------------------------------------------------
 * 5️⃣ End-to-End Example of One Filter Toggle (e.g. check "red"):
 * ------------------------------------------------------------------
 * - User checks "أحمر" under color:
 *    ⮕ `selectedFilters.color` becomes: ["red"]
 * - Component updates:
 *    ⮕ `updateFiltersInUrl({ color: ["red"] })`
 * - URL becomes:
 *    ⮕ ?filters={"color":["red"]}
 * - On page reload:
 *    ⮕ `parseFilters()` rehydrates the filters from the URL
 *    ⮕ Checkbox stays checked
 *
 * 📌 Summary:
 * - Only one `filters` param in URL
 * - All changes centralized & scalable
 * - Component-agnostic: any filter group can use this
 */

"use client";

import { useSearchParams, useRouter } from "next/navigation";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import {
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from "@/components/ui/accordion";
import { Filter } from "@/types";

type Props = {
  filter: Filter;
};

function parseFilters(searchParams: URLSearchParams): Record<string, string[]> {
  try {
    const raw = searchParams.get("filters") || "{}";
    return JSON.parse(raw);
  } catch {
    return {};
  }
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
function updateFiltersInUrl(filters: Record<string, string[]>, router: any) {
  const query = new URLSearchParams();
  query.set("filters", JSON.stringify(filters));
  router.push("?" + query.toString());
}

export function FilterCheckbox({ filter }: Props) {
  const searchParams = useSearchParams();
  const router = useRouter();

  const selectedFilters = parseFilters(searchParams);
  const selectedValues = selectedFilters[filter.attributeId] || [];

  const handleChange = (value: string) => {
    const current = selectedValues.includes(value)
      ? selectedValues.filter((v) => v !== value)
      : [...selectedValues, value];

    const newFilters = {
      ...selectedFilters,
      [filter.attributeId]: current,
    };

    updateFiltersInUrl(newFilters, router);
  };

  return (
    <AccordionItem value={filter.attributeId}>
      <AccordionTrigger className="hover:no-underline">
        {filter.attributeName}
      </AccordionTrigger>
      <AccordionContent>
        <div className="flex flex-col gap-2">
          {filter.options.map((option) => (
            <Label
              key={option.id}
              htmlFor={option.id}
              className="flex items-center gap-2 text-sm cursor-pointer"
            >
              <Checkbox
                className="border-black"
                id={option.id}
                checked={selectedValues.includes(option.value)}
                onCheckedChange={() => handleChange(option.value)}
              />
              {option.displayName}
            </Label>
          ))}
        </div>
      </AccordionContent>
    </AccordionItem>
  );
}
