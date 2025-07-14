"use client";

import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import getSlug from "speakingurl";

import {
  Form,
  FormField,
  FormItem,
  FormLabel,
  FormControl,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

import { FiltersSubCategoryForm } from "./FiltersSubCategoryForm";
import { useSubCategoryFormContext } from "../SubcategoryContext";
import { useEffect } from "react";
import { toast } from "@/hooks/use-toast";
import { useRouter } from "next/navigation";
import { createSubCategoryWithFilters } from "@/lib/actions/CreateSubcategory";

const formSchema = z.object({
  name: z.string().min(1),
  slug: z.string().min(1),
  categoryId: z.string().min(1),
});

export default function CreateSubCategoryForm() {
  const form = useForm({
    resolver: zodResolver(formSchema),
    defaultValues: { name: "", slug: "", categoryId: "" },
  });

  const router = useRouter();

  const name = useWatch({ control: form.control, name: "name" });

  const { categoryId, setCategoryId, filters, setFilters, categories } =
    useSubCategoryFormContext();

  // Sync categoryId with form + context
  const onCategoryChange = (id: string) => {
    form.setValue("categoryId", id);
    setCategoryId(id);
    setFilters({});
  };

  // Auto slug
  useEffect(() => {
    if (name?.trim()) {
      form.setValue("slug", getSlug(name, { lang: "ar" }));
    }
  }, [name, form]);

  const onSubmit = async (values: z.infer<typeof formSchema>) => {
    const payload = {
      ...values,
      filters,
    };
    const res = await createSubCategoryWithFilters(payload);

    if (res.success) {
      toast({
        description: res.message,
      });
      router.push("/admin/subcategories");
    } else {
      toast({
        variant: "destructive",
        description: res.message,
      });
    }
  };

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
        <FormField
          control={form.control}
          name="name"
          render={({ field }) => (
            <FormItem>
              <FormLabel>اسم الفئة الفرعية</FormLabel>
              <FormControl>
                <Input {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="categoryId"
          render={() => (
            <FormItem>
              <FormLabel>القسم الرئيسي</FormLabel>
              <FormControl>
                <Select onValueChange={onCategoryChange} value={categoryId}>
                  <SelectTrigger>
                    <SelectValue placeholder="اختر قسمًا" />
                  </SelectTrigger>
                  <SelectContent>
                    {categories.map((cat) => (
                      <SelectItem key={cat.id} value={cat.id}>
                        {cat.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        {categoryId && <FiltersSubCategoryForm />}

        <Button type="submit" className="w-full">
          إنشاء الفئة الفرعية
        </Button>
      </form>
    </Form>
  );
}
