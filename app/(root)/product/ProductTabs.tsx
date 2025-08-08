"use client";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Table, TableBody, TableCell, TableRow } from "@/components/ui/table";
import { Skeleton } from "@/components/ui/skeleton";
import { enrichProductAttributes } from "@/lib/actions/product";
import { useState, useTransition } from "react";

interface ProductTabsProps {
  description: string;
  attributes: Array<{
    value: string;
    attribute: {
      id: string;
      name: string;
    };
  }>;
}

export const ProductTabs: React.FC<ProductTabsProps> = ({
  description,
  attributes,
}) => {
  const [attrs, setAttrs] = useState<
    Array<{ displayName: string; name: string }>
  >([]);
  const [isPending, startTransition] = useTransition();
  const [isAttributesLoaded, setIsAttributesLoaded] = useState(false);

  const handleTabChange = (value: string) => {
    // Only fetch attributes if switching to details tab and not already loaded
    if (value === "details" && !isAttributesLoaded && !isPending) {
      startTransition(async () => {
        try {
          const enrichedAttrs = await enrichProductAttributes(attributes);
          setAttrs(enrichedAttrs);
          setIsAttributesLoaded(true);
        } catch (error) {
          console.error("Failed to load attributes:", error);
        }
      });
    }
  };

  const renderAttributesTable = () => {
    if (isPending) {
      return (
        <div className="space-y-2">
          <Skeleton className="h-10 w-full" />
          {Array.from({ length: 4 }).map((_, index) => (
            <div key={index} className="flex space-x-2 rtl:space-x-reverse">
              <Skeleton className="h-8 flex-1" />
              <Skeleton className="h-8 flex-1" />
            </div>
          ))}
        </div>
      );
    }

    if (attrs.length === 0) {
      return (
        <div className="text-center text-muted-foreground py-8">
          لا توجد معلومات إضافية متاحة
        </div>
      );
    }

    return (
      <Table>
        <TableBody>
          {attrs.map((attr, index) => (
            <TableRow key={`${attr.name}-${index}`}>
              <TableCell className="font-medium text-right">
                {attr.displayName}
              </TableCell>
              <TableCell className="text-right">{attr.name}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    );
  };

  return (
    <div className="w-full mt-8 dir-rtl">
      <Tabs
        defaultValue="description"
        className="w-full"
        onValueChange={handleTabChange}
      >
        <TabsList className="grid w-full grid-cols-2 h-auto p-1 bg-muted/50 rounded-lg">
          <TabsTrigger
            value="description"
            className="text-sm font-medium rounded-md data-[state=active]:bg-background data-[state=active]:text-foreground data-[state=active]:shadow-sm transition-all"
          >
            وصف المنتج
          </TabsTrigger>
          <TabsTrigger
            value="details"
            className="text-sm font-medium rounded-md data-[state=active]:bg-background data-[state=active]:text-foreground data-[state=active]:shadow-sm transition-all"
          >
            المعلومات
          </TabsTrigger>
        </TabsList>

        <TabsContent
          value="description"
          className="py-6 text-sm leading-7 text-muted-foreground text-right"
        >
          <div className="prose prose-sm max-w-none text-right">
            {description}
          </div>
        </TabsContent>

        <TabsContent
          value="details"
          className="py-6 text-sm leading-7 text-muted-foreground"
        >
          {renderAttributesTable()}
        </TabsContent>
      </Tabs>
    </div>
  );
};
