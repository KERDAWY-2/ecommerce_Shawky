"use client";

import { Input } from "@/components/ui/input";
import {
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { formatCurrency } from "@/lib/utils";
import { useRef } from "react";
import { useFormContext } from "react-hook-form";

interface FormattedNumberInputProps {
  name: string;
  label: string;
  placeholder?: string;
  disabled?: boolean;
}

export function FormattedNumberInput({
  name,
  label,
  placeholder,
  disabled,
}: FormattedNumberInputProps) {
  const { control } = useFormContext();
  const lastFormattedValue = useRef<string>("");

  return (
    <FormField
      control={control}
      name={name}
      render={({ field }) => (
        <FormItem>
          <FormLabel>{label}</FormLabel>
          <FormControl>
            <Input
              disabled={disabled}
              inputMode="decimal"
              placeholder={placeholder}
              onChange={(e) => {
                const raw = e.target.value.replace(/[^\d.]/g, "");
                const parsed = parseFloat(raw);
                if (!isNaN(parsed)) {
                  field.onChange(parsed);
                  lastFormattedValue.current = formatCurrency(parsed);
                } else {
                  field.onChange(0);
                  lastFormattedValue.current = formatCurrency(0);
                }
              }}
              onFocus={(e) => {
                const raw = field.value?.toString() || "";
                e.target.value = raw;
              }}
              onBlur={(e) => {
                const value = field.value;
                e.target.value = formatCurrency(value || 0);
              }}
              defaultValue={formatCurrency(field.value || 0)}
            />
          </FormControl>
          <FormMessage />
        </FormItem>
      )}
    />
  );
}
