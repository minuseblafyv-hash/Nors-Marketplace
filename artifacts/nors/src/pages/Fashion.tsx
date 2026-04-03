import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { ProductCard } from "@/components/ProductCard";
import { Skeleton } from "@/components/ui/skeleton";
import { useListProducts } from "@workspace/api-client-react";
import { motion } from "framer-motion";

export default function Fashion() {
  // Только type:fashion и НЕ б/у
  const { data: allFashion, isLoading } = useListProducts({ type: "fashion" });
  const products = (allFashion ?? []).filter((p) => !p.isUserAd);

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Header />
      <main className="flex-1 pt-32">
        {/* Hero */}
        <section className="py-20 bg-foreground text-background">
          <div className="container mx-auto px-4 md:px-6 text-center">
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-xs tracking-[0.3em] uppercase text-background/60 mb-4"
            >
              Эксклюзивная коллекция
            </motion.p>
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-5xl md:text-7xl font-bold tracking-tight mb-6"
            >
              ENFANTS RICHES
              <br />
              <span className="text-primary">DÉPRIMÉS</span>
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-lg text-background/70 max-w-2xl mx-auto"
            >
              Деструктивная роскошь. Лимитированные дропы. Только для тех, кто понимает.
            </motion.p>
          </div>
        </section>

        {/* Коллекция */}
        <section className="py-16">
          <div className="container mx-auto px-4 md:px-6">
            <div className="flex items-center justify-between mb-10">
              <h2 className="text-3xl font-bold">Коллекция</h2>
              <span className="text-muted-foreground text-sm">
                {!isLoading ? `${products.length} товаров` : ""}
              </span>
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
            ) : products.length > 0 ? (
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                {products.map((product, i) => (
                  <ProductCard key={product.id} product={product} index={i} />
                ))}
              </div>
            ) : (
              <div className="text-center py-20 text-muted-foreground">
                <p className="text-lg">Коллекция скоро появится</p>
              </div>
            )}
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
