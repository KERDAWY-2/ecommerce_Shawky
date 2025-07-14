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
import { useForm, useFieldArray, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useRouter } from "next/navigation";
import getSlug from "speakingurl";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useEffect } from "react";
import { useToast } from "@/hooks/use-toast";
import { createCategoryWithAttributes } from "@/lib/actions/CreateCategory";

const formSchema = z.object({
  name: z.string().min(1, "اسم القسم مطلوب"),
  slug: z.string().optional(),
  newAttributes: z
    .array(
      z.object({
        isNew: z.boolean(),
        name: z.string().optional(),
        slug: z.string().optional(),
        existingId: z.string().optional(),
      })
    )
    .optional(),
});

type CategoryFormValues = z.infer<typeof formSchema>;

const preparePayload = (values: CategoryFormValues) => {
  const attributes = values.newAttributes || [];

  const existingAttributeIds = attributes
    .filter((attr) => !attr.isNew && attr.existingId)
    .map((attr) => attr.existingId!)
    .filter(Boolean);

  const newAttributes = attributes
    .filter((attr) => attr.isNew && attr.name?.trim())
    .map((attr) => ({
      name: attr.name!,
      slug: getSlug(attr.name!, { lang: "ar" }),
    }));

  return {
    name: values.name,
    slug: getSlug(values.name, { lang: "ar" }),
    existingAttributeIds,
    newAttributes,
  };
};

export default function CreateCategoryForm({
  attributes,
}: {
  attributes: {
    id: string;
    name: string;
  }[];
}) {
  const router = useRouter();
  const { toast } = useToast();

  const form = useForm<CategoryFormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      slug: "",
      newAttributes: [{ isNew: false, name: "", slug: "", existingId: "" }],
    },
  });

  const { fields, append, remove } = useFieldArray({
    control: form.control,
    name: "newAttributes",
  });

  // Watch the category name and auto-generate slug
  const categoryName = useWatch({ control: form.control, name: "name" });

  useEffect(() => {
    if (categoryName?.trim()) {
      const slug = getSlug(categoryName, { lang: "ar" });
      form.setValue("slug", slug);
    }
  }, [categoryName, form]);

  // Auto-generate slug for attribute when name changes for the input field
  const handleAttributeNameChange = (index: number, name: string) => {
    if (name?.trim()) {
      const slug = getSlug(name, { lang: "ar" });
      form.setValue(`newAttributes.${index}.slug`, slug);
    }
  };

  const onSubmit = async (values: CategoryFormValues) => {
    try {
      const payload = preparePayload(values);
      console.log("Prepared payload:", payload);

      const res = await createCategoryWithAttributes(payload);

      if (res.success) {
        toast({
          description: res.message,
        });
        router.push("/");
      } else {
        toast({
          variant: "destructive",
          description: res.message,
        });
      }
    } catch (error) {
      console.error("Submit error:", error);
      toast({
        variant: "destructive",
        description: "حدث خطأ أثناء الإنشاء",
      });
    }
  };

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <h2 className="text-2xl font-bold">إضافة قسم جديد</h2>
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
                  <Input placeholder="مثال: إلكترونيات" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          {/* Attributes Section */}
          <Separator />
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">الخصائص</h3>

            {fields.map((field, index) => (
              <div key={field.id} className="grid grid-cols-12 gap-4 items-end">
                <div className="col-span-10">
                  {form.watch(`newAttributes.${index}.isNew`) ? (
                    <FormField
                      control={form.control}
                      name={`newAttributes.${index}.name`}
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>اسم الخاصية (جديد)</FormLabel>
                          <FormControl>
                            <Input
                              placeholder="مثال: اللون"
                              {...field}
                              onChange={(e) => {
                                field.onChange(e);
                                handleAttributeNameChange(
                                  index,
                                  e.target.value
                                );
                              }}
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  ) : (
                    <FormField
                      control={form.control}
                      name={`newAttributes.${index}.existingId`}
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>اختر خاصية موجودة</FormLabel>
                          <Select
                            onValueChange={field.onChange}
                            value={field.value}
                          >
                            <FormControl>
                              <SelectTrigger>
                                <SelectValue placeholder="اختر خاصية" />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                              {attributes.map((attr) => (
                                <SelectItem key={attr.id} value={attr.id}>
                                  {attr.name}
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  )}
                </div>

                {/* Actions */}
                <div className="col-span-2 flex gap-1">
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => {
                      const currentIsNew = form.watch(
                        `newAttributes.${index}.isNew`
                      );
                      form.setValue(
                        `newAttributes.${index}.isNew`,
                        !currentIsNew
                      );
                      // Clear fields when switching
                      form.setValue(`newAttributes.${index}.name`, "");
                      form.setValue(`newAttributes.${index}.existingId`, "");
                      form.setValue(`newAttributes.${index}.slug`, "");
                    }}
                  >
                    {form.watch(`newAttributes.${index}.isNew`)
                      ? "اختر"
                      : "جديد"}
                  </Button>

                  <Button
                    type="button"
                    variant="destructive"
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
              onClick={() =>
                append({ name: "", isNew: false, slug: "", existingId: "" })
              }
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
                جاري الإنشاء...
              </>
            ) : (
              "إنشاء القسم"
            )}
          </Button>
        </form>
      </Form>
    </div>
  );
}
