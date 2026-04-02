import { useState, useEffect } from "react";
import { useSearch } from "wouter";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { ProductCard } from "@/components/ProductCard";
import { Skeleton } from "@/components/ui/skeleton";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useListProducts } from "@workspace/api-client-react";
import { Search } from "lucide-react";

const CATEGORIES = [
  { value: "all", label: "Все" },
  { value: "mice", label: "Мыши" },
  { value: "keyboards", label: "Клавиатуры" },
  { value: "audio", label: "Аудио" },
  { value: "other", label: "Другое" },
];

export default function Devices() {
  const search = useSearch();
  const params = new URLSearchParams(search);
  const initialCategory = params.get("category") || "all";
  const initialSearch = params.get("search") || "";

  const [activeCategory, setActiveCategory] = useState(initialCategory);
  const [searchQuery, setSearchQuery] = useState(initialSearch);
  const [appliedSearch, setAppliedSearch] = useState(initialSearch);

  useEffect(() => {
    const p = new URLSearchParams(search);
    setActiveCategory(p.get("category") || "all");
    setAppliedSearch(p.get("search") || "");
    setSearchQuery(p.get("search") || "");
  }, [search]);

  const queryParams: Record<string, string> = { type: "device" };
  if (activeCategory !== "all") queryParams.category = activeCategory;
  if (appliedSearch) queryParams.search = appliedSearch;

  const { data: products, isLoading } = useListProducts({ params: queryParams });

  function handleSearchSubmit(e: React.FormEvent) {
    e.preventDefault();
    setAppliedSearch(searchQuery);
  }

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Header />
      <main className="flex-1 pt-32">
        <div className="container mx-auto px-4 md:px-6 py-10">
          <h1 className="text-4xl font-bold mb-8">Девайсы</h1>

          <div className="flex flex-col md:flex-row gap-4 mb-8">
            <div className="flex gap-2 flex-wrap">
              {CATEGORIES.map((cat) => (
                <Button
                  key={cat.value}
                  variant={activeCategory === cat.value ? "default" : "outline"}
                  className="rounded-full"
                  onClick={() => setActiveCategory(cat.value)}
                  data-testid={`btn-category-${cat.value}`}
                >
                  {cat.label}
                </Button>
              ))}
            </div>

            <form onSubmit={handleSearchSubmit} className="flex gap-2 md:ml-auto">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Поиск..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-9 rounded-full w-64"
                  data-testid="input-devices-search"
                />
              </div>
              <Button type="submit" className="rounded-full" data-testid="btn-devices-search">
                Найти
              </Button>
            </form>
          </div>

          {isLoading ? (
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
              {Array.from({ length: 8 }).map((_, i) => (
                <div key={i} className="space-y-3">
                  <Skeleton className="aspect-square rounded-xl" />
                  <Skeleton className="h-4 w-2/3" />
                  <Skeleton className="h-4 w-1/2" />
                </div>
              ))}
            </div>
          ) : products && products.length > 0 ? (
            <>
              <p className="text-sm text-muted-foreground mb-4">{products.length} товаров найдено</p>
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                {products.filter(p => !p.isUserAd).map((product, i) => (
                  <ProductCard key={product.id} product={product} index={i} />
                ))}
              </div>
            </>
          ) : (
            <div className="text-center py-20">
              <p className="text-lg text-muted-foreground">Товары не найдены</p>
              <Button
                className="mt-4 rounded-full"
                onClick={() => { setActiveCategory("all"); setAppliedSearch(""); setSearchQuery(""); }}
                data-testid="btn-reset-filters"
              >
                Сбросить фильтры
              </Button>
            </div>
          )}
        </div>
      </main>
      <Footer />
    </div>
  );
}
