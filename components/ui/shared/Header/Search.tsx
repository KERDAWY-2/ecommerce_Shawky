"use client";

import { Input } from "../../input";

// import { useEffect, useReducer, useRef, useTransition } from "react";
// import { Button } from "@/components/ui/button";
// import { Input } from "@/components/ui/input";
// import { Card, CardContent } from "@/components/ui/card";
// import { Separator } from "@/components/ui/separator";
// import { SearchIcon, Loader2 } from "lucide-react";
// import Link from "next/link";
// import Image from "next/image";
// import { getSearchedProducts, saveSearchQuery } from "@/lib/actions/products";
// import { useRouter } from "next/navigation";

// interface SearchResult {
//   name: string;
//   description: string;
//   images: string[];
//   slug: string;
// }

// type State = {
//   query: string;
//   results: SearchResult[];
//   isLoading: boolean;
//   showDropdown: boolean;
//   hasSearched: boolean;
// };

// type Action =
//   | { type: "SET_QUERY"; payload: string }
//   | { type: "SET_RESULTS"; payload: SearchResult[] }
//   | { type: "SET_LOADING"; payload: boolean }
//   | { type: "SHOW_DROPDOWN"; payload: boolean }
//   | { type: "SET_HAS_SEARCHED"; payload: boolean }
//   | { type: "RESET" };

// const initialState: State = {
//   query: "",
//   results: [],
//   isLoading: false,
//   showDropdown: false,
//   hasSearched: false,
// };

// function reducer(state: State, action: Action): State {
//   switch (action.type) {
//     case "SET_QUERY":
//       return { ...state, query: action.payload };
//     case "SET_RESULTS":
//       return { ...state, results: action.payload };
//     case "SET_LOADING":
//       return { ...state, isLoading: action.payload };
//     case "SHOW_DROPDOWN":
//       return { ...state, showDropdown: action.payload };
//     case "SET_HAS_SEARCHED":
//       return { ...state, hasSearched: action.payload };
//     case "RESET":
//       return initialState;
//     default:
//       return state;
//   }
// }

const Search = () => {
  // const [state, dispatch] = useReducer(reducer, initialState);
  // const searchRef = useRef<HTMLDivElement>(null);
  // const inputRef = useRef<HTMLInputElement>(null);
  // const router = useRouter();

  // const [isPending, startTransition] = useTransition();

  // // Debounced search
  // useEffect(() => {
  //   const timeoutId = setTimeout(async () => {
  //     const q = state.query.trim();
  //     if (q.length > 3) {
  //       dispatch({ type: "SET_LOADING", payload: true });
  //       dispatch({ type: "SET_HAS_SEARCHED", payload: true });
  //       try {
  //         const results = await getSearchedProducts(q, 5);
  //         dispatch({ type: "SET_RESULTS", payload: results });
  //         dispatch({ type: "SHOW_DROPDOWN", payload: true });
  //       } catch (err) {
  //         console.error("Search error:", err);
  //         dispatch({ type: "SET_RESULTS", payload: [] });
  //       } finally {
  //         dispatch({ type: "SET_LOADING", payload: false });
  //       }
  //     } else {
  //       dispatch({ type: "SET_RESULTS", payload: [] });
  //       dispatch({ type: "SHOW_DROPDOWN", payload: false });
  //       dispatch({ type: "SET_HAS_SEARCHED", payload: false });
  //     }
  //   }, 300);

  //   return () => clearTimeout(timeoutId);
  // }, [state.query]);

  // // Close dropdown on outside click
  // useEffect(() => {
  //   const handleClickOutside = (e: MouseEvent) => {
  //     if (searchRef.current && !searchRef.current.contains(e.target as Node)) {
  //       dispatch({ type: "SHOW_DROPDOWN", payload: false });
  //     }
  //   };
  //   document.addEventListener("mousedown", handleClickOutside);
  //   return () => document.removeEventListener("mousedown", handleClickOutside);
  // }, []);

  // const handleSubmit = (e: React.FormEvent) => {
  //   e.preventDefault();
  //   const q = state.query.trim();
  //   if (!q) return;

  //   startTransition(async () => {
  //     await saveSearchQuery(userId!, q);
  //     router.replace(`/search?query=${encodeURIComponent(q)}`);
  //     dispatch({ type: "SHOW_DROPDOWN", payload: false });
  //     dispatch({ type: "SET_QUERY", payload: "" });
  //   });
  // };

  // const handleInputFocus = () => {
  //   if (
  //     state.results.length > 0 ||
  //     (state.hasSearched && state.query.length > 3)
  //   ) {
  //     dispatch({ type: "SHOW_DROPDOWN", payload: true });
  //   }
  // };

  // const closeDropdown = () => {
  //   dispatch({ type: "SHOW_DROPDOWN", payload: false });
  // };

  return (
    // <div className="relative w-full max-w-full block" ref={searchRef}>
    //   <form onSubmit={handleSubmit}>
    //     <div className="flex w-full items-center space-x-2">
    //       <Input
    //         ref={inputRef}
    //         name="query"
    //         type="text"
    //         placeholder="ابحث عن المنتجات"
    //         className="md:w-[250px] lg:w-[300px] w-[200px]"
    //         value={state.query}
    //         onChange={(e) =>
    //           dispatch({ type: "SET_QUERY", payload: e.target.value })
    //         }
    //         onFocus={handleInputFocus}
    //         autoComplete="off"
    //       />
    //       <Button type="submit" size="icon" disabled={isPending}>
    //         {isPending ? (
    //           <Loader2 className="h-4 w-4 animate-spin" />
    //         ) : (
    //           <SearchIcon className="h-4 w-4" />
    //         )}
    //       </Button>
    //     </div>
    //   </form>

    //   {state.showDropdown && (
    //     <Card className="absolute top-full left-0 right-0 mt-1 z-[9999] max-h-96 w-full shadow-lg">
    //       <CardContent className="p-0">
    //         {state.isLoading ? (
    //           <div className="flex items-center justify-center p-4">
    //             <Loader2 className="h-4 w-4 animate-spin mr-2" />
    //             <span className="text-sm text-muted-foreground">
    //               جاري البحث
    //             </span>
    //           </div>
    //         ) : state.results.length > 0 ? (
    //           <div className="max-h-80 overflow-y-auto">
    //             {state.results.map((product, index) => (
    //               <div key={product.slug}>
    //                 <Link
    //                   href={`/product/${product.slug}`}
    //                   onClick={closeDropdown}
    //                   className="block hover:bg-muted/50 transition-colors"
    //                 >
    //                   <div className="flex items-center p-3 space-x-3">
    //                     <div className="w-12 h-12 relative rounded-md overflow-hidden bg-muted">
    //                       {product.images?.[0] ? (
    //                         <Image
    //                           src={product.images[0]}
    //                           alt={product.name}
    //                           fill
    //                           className="object-cover"
    //                           sizes="48px"
    //                         />
    //                       ) : (
    //                         <div className="w-full h-full bg-muted flex items-center justify-center">
    //                           <SearchIcon className="h-4 w-4 text-muted-foreground" />
    //                         </div>
    //                       )}
    //                     </div>
    //                     <div className="flex-1 min-w-0">
    //                       <h4 className="text-sm font-medium text-foreground truncate">
    //                         {product.name}
    //                       </h4>
    //                       <p className="text-xs text-muted-foreground line-clamp-2 mt-1">
    //                         {product.description}
    //                       </p>
    //                     </div>
    //                   </div>
    //                 </Link>
    //                 {index < state.results.length - 1 && <Separator />}
    //               </div>
    //             ))}
    //             <Separator />
    //             <div className="p-3">
    //               <Link
    //                 href={`/search?query=${encodeURIComponent(state.query)}`}
    //                 onClick={closeDropdown}
    //                 className="text-sm text-primary hover:underline"
    //               >
    //                 View all results for &quot;{state.query}&quot;
    //               </Link>
    //             </div>
    //           </div>
    //         ) : state.hasSearched && state.query.length > 3 ? (
    //           <div className="p-4 text-center">
    //             <p className="text-sm text-muted-foreground">
    //               No products found
    //             </p>
    //             <p className="text-xs text-muted-foreground mt-1">
    //               Try searching with different keywords
    //             </p>
    //           </div>
    //         ) : null}
    //       </CardContent>
    //     </Card>
    //   )}
    // </div>

    <Input type="search" placeholder="" className="xl:w-96 lg:w-72 w-64" />
  );
};

export default Search;
