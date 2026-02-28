"use client";

import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Loader2, SearchIcon, SearchX } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { Product } from "@/types"; // Imported Product type
import { useDebouncedCallback } from "@/hooks/use-Debounce";
import { getSearchedProductSuggestions } from "@/lib/actions/product";
import { Button } from "../../button";

const Search = () => {
  const [query, setQuery] = useState("");
  const [suggestions, setSuggestions] = useState<Product[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [showDropdown, setShowDropdown] = useState(false);
  const [hasSearched, setHasSearched] = useState(false);
  const router = useRouter();

  // Debounced version of fetchSuggestions (runs after 300ms of no changes)
  const debouncedFetchSuggestions = useDebouncedCallback(async (q: string) => {
    if (q.length < 3) {
      setSuggestions([]);
      setShowDropdown(false);
      setHasSearched(false);
      return;
    }

    setIsLoading(true);
    setHasSearched(false);

    try {
      const results = await getSearchedProductSuggestions(q, 5);

      setSuggestions(results);
      setHasSearched(true);
      setShowDropdown(true); // Always show dropdown after search
    } catch {
      setSuggestions([]);
      setHasSearched(true);
      setShowDropdown(true);
    } finally {
      setIsLoading(false);
    }
  }, 300);

  // Handle input change: update query and trigger debounced fetch
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newQuery = e.target.value;
    setQuery(newQuery);
    debouncedFetchSuggestions(newQuery);
  };

  // Submit to /search page
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) {
      router.push(`/search?q=${encodeURIComponent(query)}`);
      setShowDropdown(false);
    }
  };

  // Handle blur to hide dropdown after a delay
  const handleBlur = () => {
    setTimeout(() => setShowDropdown(false), 150);
  };

  return (
    <div className="relative md:w-96 mt-5 md:mt-0 w-80" dir="rtl">
      <form onSubmit={handleSubmit} className="relative">
        <Input
          type="search"
          placeholder="ابحث عن منتجات..."
          className="w-full pr-10"
          value={query}
          onChange={handleChange}
          onBlur={handleBlur}
          onFocus={() => query.length >= 3 && setShowDropdown(true)}
        />
        <Button
          type="submit"
          variant="ghost"
          size="icon"
          className="absolute right-0 top-0 h-full px-3"
        >
          <SearchIcon className="h-5 w-5 text-primary" />
        </Button>
      </form>

      {showDropdown && (
        <Card className="absolute z-50 mt-1 w-full shadow-lg rounded-lg overflow-hidden">
          <CardContent className="p-0">
            {isLoading ? (
              <div className="flex items-center justify-center p-4">
                <Loader2 className="h-5 w-5 animate-spin text-primary" />
                <span className="mr-2 text-sm text-gray-600">
                  جاري البحث...
                </span>
              </div>
            ) : hasSearched && suggestions.length > 0 ? (
              <>
                {suggestions.map((product, index) => (
                  <div key={product.slug}>
                    <Link
                      href={`/product/${product.slug}`}
                      className="flex items-center p-3 hover:bg-gray-100 transition-colors"
                    >
                      <div className="relative w-16 h-16 rounded-md overflow-hidden mr-3">
                        <Image
                          src={
                            (product.images[0] as string) || "/placeholder.png"
                          }
                          alt={product.name}
                          fill
                          className="object-cover"
                        />
                      </div>
                      <div className="flex-1 mr-4">
                        <h4 className="text-sm font-semibold text-gray-900 truncate">
                          {product.name}
                        </h4>
                        <p className="text-xs text-gray-500 line-clamp-2 mt-1">
                          {product.shortDesc}
                        </p>
                      </div>
                    </Link>
                    {index < suggestions.length - 1 && <Separator />}
                  </div>
                ))}
                <div className="p-3 text-center">
                  <button
                    onMouseDown={handleSubmit}
                    className="text-sm text-primary hover:underline"
                  >
                    عرض جميع النتائج لـ {query}
                  </button>
                </div>
              </>
            ) : hasSearched && suggestions.length === 0 ? (
              <div className="p-6 text-center">
                <div className="flex flex-col items-center gap-3">
                  <div className="w-12 h-12 rounded-full bg-gray-100 flex items-center justify-center">
                    <SearchX className="h-6 w-6 text-gray-400" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-gray-700 mb-1">
                      لا توجد نتائج لـ &quot;{query}&quot;
                    </p>
                    <p className="text-xs text-gray-500">
                      جرب البحث بكلمات مختلفة أو تحقق من الإملاء
                    </p>
                  </div>
                  {/* <Link
                    href="/"
                    className="text-xs text-primary hover:underline mt-2"
                  >
                    البحث في جميع المنتجات
                  </Link> */}
                </div>
              </div>
            ) : null}
          </CardContent>
        </Card>
      )}
    </div>
  );
};

export default Search;
