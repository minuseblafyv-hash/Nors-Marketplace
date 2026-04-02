import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { ProductCard } from "@/components/ProductCard";
import { useListProducts, useAddToCart, getListProductsQueryKey, getGetCartQueryKey } from "@workspace/api-client-react";
import { useCart } from "@/context/CartContext";
import { useQueryClient } from "@tanstack/react-query";

export default function Fashion() {
  const { sessionId } = useCart();
  const queryClient = useQueryClient();

  const { data: fashionItems, isLoading } = useListProducts(
    { type: "fashion" },
    { query: { queryKey: getListProductsQueryKey({ type: "fashion" }) } }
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

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      
      <main className="flex-1">
        <section className="relative h-[50vh] min-h-[400px] flex items-center justify-center bg-zinc-950 text-white overflow-hidden">
          {/* Aesthetic Fashion Background */}
          <div className="absolute inset-0 bg-zinc-900" />
          <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/60 to-transparent z-10" />
          
          {/* Abstract texture/noise overlay typical for high-fashion sites */}
          <div className="absolute inset-0 opacity-20 mix-blend-overlay z-20 pointer-events-none" style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=\'0 0 200 200\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cfilter id=\'noiseFilter\'%3E%3CfeTurbulence type=\'fractalNoise\' baseFrequency=\'0.65\' numOctaves=\'3\' stitchTiles=\'stitch\'/%3E%3C/filter%3E%3Crect width=\'100%25\' height=\'100%25\' filter=\'url(%23noiseFilter)\'/%3E%3C/svg%3E")' }} />

          <div className="relative z-30 text-center px-4 max-w-4xl mx-auto space-y-6">
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tighter uppercase">
              ENFANTS RICHES DÉPRIMÉS
            </h1>
            <p className="text-lg md:text-xl text-zinc-400 max-w-2xl mx-auto uppercase tracking-widest font-medium">
              Архивные коллекции / Эксклюзивный доступ
            </p>
          </div>
        </section>

        <section className="py-24 container mx-auto px-4">
          <div className="flex justify-between items-end mb-12 border-b pb-4">
            <h2 className="text-2xl font-semibold tracking-tight uppercase">Все коллекции</h2>
            <span className="text-muted-foreground text-sm uppercase tracking-wider">{fashionItems?.length || 0} изделий</span>
          </div>

          {isLoading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8 gap-y-12">
              {[...Array(8)].map((_, i) => (
                <div key={i} className="space-y-4">
                  <div className="aspect-[3/4] bg-muted animate-pulse rounded-xl" />
                  <div className="h-4 bg-muted animate-pulse rounded w-1/3" />
                  <div className="h-4 bg-muted animate-pulse rounded w-2/3" />
                </div>
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8 gap-y-12">
              {fashionItems?.map(product => (
                <ProductCard 
                  key={product.id} 
                  product={product} 
                  onAddToCart={handleAddToCart} 
                />
              ))}
              {fashionItems?.length === 0 && (
                <div className="col-span-full text-center py-20 text-muted-foreground">
                  Нет доступных товаров
                </div>
              )}
            </div>
          )}
        </section>
      </main>

      <Footer />
    </div>
  );
}
