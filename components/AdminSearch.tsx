"use client";

import { useEffect, useState, useTransition } from "react";
import { useSearchParams, useRouter, usePathname } from "next/navigation";
import { Input } from "./ui/input";
import { Button } from "./ui/button";

export default function AdminSearch() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();

  const [inputValue, setInputValue] = useState("");
  const [isPending, startTransition] = useTransition();

  const currentSection = pathname?.split("/")[2];

  useEffect(() => {
    const query = searchParams?.get("query");

    if ((!query || query.trim() === "") && !(currentSection === "overview")) {
      const params = new URLSearchParams(searchParams?.toString());

      params.set("query", "all");

      router.replace(`${pathname}?${params.toString()}`);
    }
  }, [searchParams, pathname, router, currentSection]);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const trimmed = inputValue.trim();
    const finalQuery = trimmed === "" ? "all" : trimmed;

    const params = new URLSearchParams(searchParams?.toString());
    params.set("query", finalQuery);

    startTransition(() => {
      router.push(`${pathname}?${params.toString()}`);
      setInputValue("");
    });
  };

  const getPlaceholder = () => {
    switch (currentSection) {
      case "products":
        return "Search by product name...";
      case "users":
        return "Search by user name...";
      case "orders":
        return "Search by buyer name...";
      default:
        return "Search...";
    }
  };

  if (currentSection === "overview" || currentSection === "support")
    return null;

  return (
    <form onSubmit={handleSubmit} className="flex items-center gap-2">
      <Input
        disabled={isPending}
        type="search"
        value={inputValue}
        onChange={(e) => setInputValue(e.target.value)}
        placeholder={getPlaceholder()}
        className="w-[300px]"
      />
      <Button type="submit" className="sr-only">
        Enter
      </Button>
    </form>
  );
}
