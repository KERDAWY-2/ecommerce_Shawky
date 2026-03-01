/* eslint-disable @typescript-eslint/no-unused-vars */
// app/components/forms/CategoryForm.tsx
"use client";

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
import { Separator } from "@/components/ui/separator";
import { PlusCircle, Trash2, Loader2 } from "lucide-react";
import { useForm, useFieldArray } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useRouter } from "next/navigation";
import getSlug from "speakingurl";
import { useToast } from "@/hooks/use-toast";
import {
  createCategoryWithAttributes,
  updateCategoryWithAttributes,
} from "@/lib/actions/Data_Entry/CRUDSCategory";

const formSchema = z.object({
  name: z.string().min(1, "اسم القسم مطلوب"),
  slug: z.string().optional(),
  newAttributes: z
    .array(
      z.object({
        id: z.string().optional(),
        name: z.string().optional(),
        slug: z.string().optional(),
      }),
    )
    .optional(),
  image: z.union([z.string().url(), z.custom<File>()]).optional(),
});

type CategoryFormValues = z.infer<typeof formSchema>;

const preparePayload = (values: CategoryFormValues) => {
  const attributes = (values.newAttributes || [])
    .filter((attr) => attr.name?.trim())
    .map((attr) => ({
      id: attr.id,
      name: attr.name!,
      slug: getSlug(attr.name!, { lang: "ar" }),
    }));

  return {
    name: values.name,
    slug: getSlug(values.name, { lang: "ar" }),
    attributes,
    image: values.image,
  };
};

export default function CategoryForm({
  category,
}: {
  category?: {
    id: string;
    name: string;
    slug: string;
    image?: string;
    existingToEditAttributes: Array<{
      id: string;
      name: string;
      slug: string;
    }>;
  };
}) {
  const router = useRouter();
  const { toast } = useToast();

  const form = useForm<CategoryFormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: category?.name || "",
      slug: category?.slug || "",
      image: category?.image || undefined,
      newAttributes: category?.existingToEditAttributes || [],
    },
  });

  const { fields, append, remove } = useFieldArray({
    control: form.control,
    name: "newAttributes",
  });

  const handleNameChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const name = e.target.value;
    form.setValue("name", name);
    if (name?.trim()) {
      form.setValue("slug", getSlug(name, { lang: "ar" }));
    }
  };

  const handleAttributeNameChange = (index: number, name: string) => {
    if (name?.trim()) {
      form.setValue(
        `newAttributes.${index}.slug`,
        getSlug(name, { lang: "ar" }),
      );
    }
  };

  const onSubmit = async (values: CategoryFormValues) => {
    try {
      const payload = preparePayload(values);

      const res = category
        ? await updateCategoryWithAttributes({ ...payload, id: category.id })
        : await createCategoryWithAttributes(payload);

      if (res!.success) {
        toast({ description: res!.message });
        router.push("/");
      } else {
        toast({ variant: "destructive", description: res!.message });
      }
    } catch {
      toast({ variant: "destructive", description: "حدث خطأ أثناء العملية" });
    }
  };

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <h2 className="text-2xl font-bold">
        {category ? "تعديل القسم" : "إضافة قسم جديد"}
      </h2>

      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
          {/* Category Name */}
          <FormField
            control={form.control}
            name="name"
            render={({ field }) => (
              <FormItem>
                <FormLabel>اسم القسم</FormLabel>
                <FormControl>
                  <Input
                    placeholder="مثال: إلكترونيات"
                    {...field}
                    onChange={handleNameChange}
                  />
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

          {/* Image Upload */}
          <FormField
            control={form.control}
            name="image"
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

          {/* Attributes */}
          <Separator />
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">الخصائص</h3>

            {fields.map((field, index) => (
              <div key={field.id} className="grid grid-cols-12 gap-4 items-end">
                <div className="col-span-10">
                  <FormField
                    control={form.control}
                    name={`newAttributes.${index}.name`}
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>اسم الخاصية</FormLabel>
                        <FormControl>
                          <Input
                            placeholder="مثال: اللون"
                            {...field}
                            onChange={(e) => {
                              field.onChange(e);
                              handleAttributeNameChange(index, e.target.value);
                            }}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>

                <div className="col-span-2">
                  <Button
                    type="button"
                    variant="destructive"
                    className="w-full"
                    onClick={() => remove(index)}
                  >
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            ))}

            <Button
              type="button"
              variant="outline"
              onClick={() => append({ id: undefined, name: "", slug: "" })}
            >
              <PlusCircle className="w-4 h-4 mr-2" />
              أضف خاصية
            </Button>
          </div>

          <Button
            type="submit"
            className="w-full"
            disabled={form.formState.isSubmitting}
          >
            {form.formState.isSubmitting ? (
              <>
                <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                جاري المعالجة...
              </>
            ) : category ? (
              "تحديث القسم"
            ) : (
              "إنشاء القسم"
            )}
          </Button>
        </form>
      </Form>
    </div>
  );
}
