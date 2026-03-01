"use client";

import { useForm } from "react-hook-form";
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
import { useSubCategoryFormContext } from "./SubcategoryContext";
import { toast } from "@/hooks/use-toast";
import { useRouter } from "next/navigation";
import { createOrUpdateSubCategory } from "@/lib/actions/Data_Entry/CRUDSSubcategory";

const formSchema = z.object({
  name: z.string().min(1),
  slug: z.string().min(1),
  categoryId: z.string().min(1),
  image: z.union([z.string().url(), z.custom<File>()]).optional(),
});

export default function SubCategoryForm() {
  const { state, dispatch, fetchAttributes } = useSubCategoryFormContext();
  const { categoryId, filters, categories, editSubCategory } = state;

  const form = useForm({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: editSubCategory?.name || "",
      slug: editSubCategory?.slug || "",
      categoryId: categoryId || "",
      image: editSubCategory?.image || undefined,
    },
  });

  const router = useRouter();

  // Sync categoryId with form + context
  const onCategoryChange = (id: string) => {
    form.setValue("categoryId", id);
    dispatch({ type: "SET_CATEGORY_ID", payload: id });
    dispatch({ type: "RESET_FILTERS" });
    fetchAttributes(id); // pass the fresh id instead of relying on stale state
  };

  // Auto slug
  const handleNameChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const name = e.target.value;
    form.setValue("name", name);
    if (name?.trim()) {
      form.setValue("slug", getSlug(name, { lang: "ar" }));
    }
  };

  const onSubmit = async (values: z.infer<typeof formSchema>) => {
    const payload = {
      ...values,
      filters,
    };

    const res = editSubCategory
      ? await createOrUpdateSubCategory(
          { ...payload, id: editSubCategory.id },
          true,
        )
      : await createOrUpdateSubCategory(payload);

    if (res.success) {
      toast({
        description: res.message,
      });
      router.push("/entry/subcategories");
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
                <Input {...field} onChange={handleNameChange} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        {/* Hidden Slug Field */}
        <FormField
          control={form.control}
          name="slug"
          render={({ field }) => <Input type="hidden" {...field} />}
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

        {/* Image Upload */}
        <FormField
          control={form.control}
          name="image"
          // eslint-disable-next-line @typescript-eslint/no-unused-vars
          render={({ field: { onChange, value, ...field } }) => (
            <FormItem>
              <FormLabel>صورة القسم</FormLabel>
              <FormControl>
                <Input
                  type="file"
                  accept="image/*"
                  onChange={(e) => {
                    const file = e.target.files?.[0];
                    onChange(file || undefined);
                  }}
                  {...field}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        {categoryId && <FiltersSubCategoryForm />}

        <Button
          type="submit"
          className="w-full"
          disabled={form.formState.isSubmitting}
        >
          {form.formState.isSubmitting
            ? "جاري الحفظ..."
            : editSubCategory
              ? "تحديث الفئة الفرعية"
              : "إنشاء الفئة الفرعية"}
        </Button>
      </form>
    </Form>
  );
}
