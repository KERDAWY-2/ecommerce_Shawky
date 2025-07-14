"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useTransition, useState } from "react";
import { Loader2 } from "lucide-react";

function Filter({
  fieldUrl,
  options,
  title,
}: {
  fieldUrl: string;
  options: Array<{ value: string; label: string }>;
  title: string;
}) {
  const searchParams = useSearchParams();
  const router = useRouter();
  const pathName = usePathname();

  const activeFilter = searchParams.get(fieldUrl);
  const [isPending, startTransition] = useTransition();
  const [clickedValue, setClickedValue] = useState<string | null>(null);

  function handleFilter(value: string) {
    setClickedValue(value);

    startTransition(() => {
      const params = new URLSearchParams(searchParams);
      params.set(fieldUrl, value);
      params.set("page", "1"); // optional: reset page when filter changes
      router.replace(`${pathName}?${params.toString()}`, { scroll: false });
    });
  }

  return (
    <>
      <div className="text-xl mb-2 mt-8">{title}</div>
      <ul className="space-y-1">
        {options.map((option) => {
          const isActive = activeFilter === option.value;
          const isLoading = isPending && clickedValue === option.value;

          return (
            <li key={option.value}>
              <button
                type="button"
                onClick={() => handleFilter(option.value)}
                disabled={isPending}
                className={`text-left hover:underline flex items-center gap-1 ${
                  isActive ? "font-bold" : ""
                }`}
              >
                {option.label}
                {isLoading && (
                  <Loader2 className="w-3 h-3 animate-spin text-muted-foreground" />
                )}
              </button>
            </li>
          );
        })}
      </ul>
    </>
  );
}

export default Filter;
