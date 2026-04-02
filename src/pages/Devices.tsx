import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { ProductCard } from "@/components/ProductCard";
import { useListProducts, useAddToCart, getListProductsQueryKey, getGetCartQueryKey } from "@workspace/api-client-react";
import { useCart } from "@/context/CartContext";
import { useQueryClient } from "@tanstack/react-query";
import { useLocation, useSearch } from "wouter";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Input } from "@/components/ui/input";
import { Search } from "lucide-react";
import { useState, useEffect } from "react";

export default function Devices() {
  const { sessionId } = useCart();
  const queryClient = useQueryClient();
  const searchStr = useSearch();
  const searchParams = new URLSearchParams(searchStr);
  const categoryParam = searchParams.get("category") || "all";
  const searchQueryParam = searchParams.get("search") || "";
  
  const [, setLocation] = useLocation();
  const [searchInput, setSearchInput] = useState(searchQueryParam);

  useEffect(() => {
    setSearchInput(searchQueryParam);
  }, [searchQueryParam]);

  const { data: devices, isLoading } = useListProducts(
    { 
      type: "device", 
      category: categoryParam !== "all" ? categoryParam as any : undefined,
      search: searchQueryParam || undefined
    },
    { 
      query: { 
        queryKey: getListProductsQueryKey({ 
          type: "device", 
          category: categoryParam !== "all" ? categoryParam as any : undefined,
          search: searchQueryParam || undefined
        }) 
      } 
    }
  );

  const addToCartMutation = useAddToCart({
    mutation: {
      onSuccess: () => {
        queryClient.invalidateQueries({ queryKey: getGetCartQueryKey({ sessionId }) });
      }
    }
  });

  const handleAddToCart = (productId: number) => {
    if (sessionId) {
      addToCartMutation.mutate({ data: { sessionId, productId, quantity: 1 } });
    }
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const params = new URLSearchParams(searchStr);
    if (searchInput) params.set("search", searchInput);
    else params.delete("search");
    setLocation(`/devices?${params.toString()}`);
  };

  const handleTabChange = (value: string) => {
    const params = new URLSearchParams(searchStr);
    if (value !== "all") params.set("category", value);
    else params.delete("category");
    setLocation(`/devices?${params.toString()}`);
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      
      <main className="flex-1 container mx-auto px-4 py-12">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-10 border-b pb-8">
          <div>
            <h1 className="text-4xl font-bold tracking-tight mb-2">Игровые девайсы</h1>
            <p className="text-muted-foreground">Лучшее оборудование для победы</p>
          </div>
          
          <form onSubmit={handleSearch} className="relative w-full md:w-80">
            <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
            <Input 
              placeholder="Поиск девайсов..." 
              className="pl-9 shadow-sm"
              value={searchInput}
              onChange={(e) => setSearchInput(e.target.value)}
            />
          </form>
        </div>

        <Tabs value={categoryParam} onValueChange={handleTabChange} className="mb-10">
          <TabsList className="h-12 w-full justify-start overflow-x-auto bg-transparent border-b rounded-none p-0 hide-scrollbar">
            <TabsTrigger value="all" className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:shadow-none data-[state=active]:bg-transparent px-6 font-medium">
              Все девайсы
            </TabsTrigger>
            <TabsTrigger value="mice" className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:shadow-none data-[state=active]:bg-transparent px-6 font-medium">
              Мыши
            </TabsTrigger>
            <TabsTrigger value="keyboards" className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:shadow-none data-[state=active]:bg-transparent px-6 font-medium">
              Клавиатуры
            </TabsTrigger>
            <TabsTrigger value="audio" className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:shadow-none data-[state=active]:bg-transparent px-6 font-medium">
              Аудио
            </TabsTrigger>
            <TabsTrigger value="other" className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:shadow-none data-[state=active]:bg-transparent px-6 font-medium">
              Другое
            </TabsTrigger>
          </TabsList>
        </Tabs>

        {isLoading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {[...Array(8)].map((_, i) => (
              <div key={i} className="aspect-square bg-muted animate-pulse rounded-xl" />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {devices?.map(product => (
              <ProductCard 
                key={product.id} 
                product={product} 
                onAddToCart={handleAddToCart} 
              />
            ))}
            {devices?.length === 0 && (
              <div className="col-span-full text-center py-32 text-muted-foreground flex flex-col items-center justify-center">
                <Search className="h-12 w-12 mb-4 opacity-20" />
                <p className="text-lg font-medium text-foreground mb-1">Ничего не найдено</p>
                <p>Попробуйте изменить запрос или выбрать другую категорию</p>
              </div>
            )}
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
}
