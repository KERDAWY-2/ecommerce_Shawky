"use client";

import { UseFormReturn } from "react-hook-form";

import {
  FormField,
  FormItem,
  FormLabel,
  FormControl,
  FormMessage,
} from "@/components/ui/form";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { useProductFormContext } from "../ProductContext";
import { ProductFormType } from "./CreateProductForm";

export default function AttributeRadios({
  form,
}: {
  form: UseFormReturn<ProductFormType>;
}) {
  const { attributes } = useProductFormContext();

  if (!attributes.length) return null;

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-6">
      {attributes.map((attr) => (
        <FormField
          key={attr.attributeId}
          control={form.control}
          name={`attributes.${attr.attributeId}`}
          render={({ field }) => (
            <FormItem>
              <div className="p-4 border rounded space-y-2">
                <div className="flex justify-between items-center mb-2">
                  <FormLabel className="font-semibold text-sm">
                    {attr.attributeName}
                  </FormLabel>
                </div>

                <FormControl>
                  <RadioGroup
                    value={field.value}
                    onValueChange={field.onChange}
                    className="space-y-2"
                  >
                    {attr.options.map((opt) => (
                      <FormItem
                        key={opt.id}
                        className="flex items-center gap-2 space-y-0 justify-end mt-3"
                      >
                        <FormLabel className="text-sm font-normal order-2">
                          {opt.displayName}
                        </FormLabel>
                        <FormControl className="order-1">
                          <RadioGroupItem value={opt.value} />
                        </FormControl>
                      </FormItem>
                    ))}
                  </RadioGroup>
                </FormControl>
                <FormMessage />
              </div>
            </FormItem>
          )}
        />
      ))}
    </div>
  );
}
