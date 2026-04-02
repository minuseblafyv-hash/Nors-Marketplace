import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { ProductCard } from "@/components/ProductCard";
import { useListProducts, useAddToCart, getListProductsQueryKey, getGetCartQueryKey } from "@workspace/api-client-react";
import { useCart } from "@/context/CartContext";
import { useQueryClient } from "@tanstack/react-query";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { PackageSearch } from "lucide-react";

export default function Home() {
  const { sessionId } = useCart();
  const queryClient = useQueryClient();
  
  const { data: devices } = useListProducts(
    { type: "device" },
    { query: { queryKey: getListProductsQueryKey({ type: "device" }) } }
  );

  const { data: fashionItems } = useListProducts(
    { type: "fashion" },
    { query: { queryKey: getListProductsQueryKey({ type: "fashion" }) } }
  );

  const { data: userAds } = useListProducts(
    {},
    { query: { queryKey: getListProductsQueryKey({}) } }
  );

  const filteredUserAds = userAds?.filter(p => p.isUserAd).slice(0, 4) || [];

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
        {/* Hero Section */}
        <section className="relative h-[80vh] flex items-center bg-zinc-950 text-white overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-r from-zinc-950/90 to-transparent z-10" />
          <img 
            src="/hero-bg.png" 
            alt="Hero" 
            className="absolute inset-0 w-full h-full object-cover opacity-50" 
          />
          <div className="container relative z-20 mx-auto px-4">
            <h1 className="text-5xl md:text-7xl font-bold mb-6 tracking-tight max-w-3xl">
              ПРЕМИАЛЬНЫЙ ИГРОВОЙ ОПЫТ
            </h1>
            <p className="text-xl md:text-2xl text-zinc-300 mb-8 max-w-xl">
              Откройте для себя лучшее оборудование и эксклюзивную одежду для настоящих энтузиастов.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button size="lg" className="text-lg h-14 px-8" asChild>
                <Link href="/devices">Смотреть девайсы</Link>
              </Button>
              <Button size="lg" variant="outline" className="text-lg h-14 px-8 text-white border-white hover:bg-white hover:text-black" asChild>
                <Link href="/fashion">Каталог одежды</Link>
              </Button>
            </div>
          </div>
        </section>

        {/* Recommended Devices */}
        <section className="py-20 container mx-auto px-4">
          <div className="flex items-center justify-between mb-10">
            <h2 className="text-3xl font-bold">Рекомендуем для вас</h2>
            <Link href="/devices" className="text-primary font-medium hover:underline hidden sm:block">
              Смотреть все
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-6">
            {devices?.slice(0, 6).map(product => (
              <ProductCard 
                key={product.id} 
                product={product} 
                onAddToCart={handleAddToCart} 
              />
            ))}
          </div>
          <div className="mt-8 text-center sm:hidden">
            <Button variant="outline" className="w-full" asChild>
               <Link href="/devices">Смотреть все девайсы</Link>
            </Button>
          </div>
        </section>

        {/* Fashion Section */}
        <section className="py-20 bg-muted/30">
          <div className="container mx-auto px-4">
            <div className="flex flex-col lg:flex-row gap-12 items-center">
              <div className="flex-1 space-y-6 max-w-xl">
                <h2 className="text-4xl font-bold uppercase tracking-tight">Эксклюзивная одежда</h2>
                <p className="text-lg text-muted-foreground">
                  ENFANTS RICHES DÉPRIMÉS и другие премиальные бренды. Выделяйтесь не только в игре, но и в жизни.
                </p>
                <Button size="lg" asChild>
                  <Link href="/fashion">Смотреть коллекцию</Link>
                </Button>
              </div>
              <div className="flex-1 grid grid-cols-1 sm:grid-cols-2 gap-6 w-full">
                {fashionItems?.slice(0, 4).map(product => (
                  <ProductCard 
                    key={product.id} 
                    product={product} 
                    onAddToCart={handleAddToCart} 
                  />
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Order Tracking Widget */}
        <section className="py-16 border-t">
          <div className="container mx-auto px-4">
            <div className="max-w-2xl mx-auto bg-card border rounded-2xl p-8 text-center shadow-sm">
              <PackageSearch className="w-12 h-12 mx-auto mb-4 text-primary" />
              <h2 className="text-2xl font-bold mb-2">Отследить заказ</h2>
              <p className="text-muted-foreground mb-6">Введите номер вашего заказа, чтобы узнать его статус</p>
              <div className="flex gap-2 max-w-md mx-auto">
                <input 
                  type="text" 
                  placeholder="Например: ORD-12345" 
                  className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                />
                <Button>Найти</Button>
              </div>
            </div>
          </div>
        </section>

        {/* User Ads Section */}
        {filteredUserAds.length > 0 && (
          <section className="py-20 bg-muted/10 container mx-auto px-4 border-t">
            <div className="mb-10">
              <h2 className="text-3xl font-bold">Объявления пользователей</h2>
              <p className="text-muted-foreground mt-2">Проверенные Б/У девайсы от нашего комьюнити</p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
              {filteredUserAds.map(product => (
                <ProductCard 
                  key={product.id} 
                  product={product} 
                  onAddToCart={handleAddToCart} 
                />
              ))}
            </div>
          </section>
        )}
      </main>
      
      <Footer />
    </div>
  );
}
