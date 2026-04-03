import { useLocation } from "wouter";
import { motion } from "framer-motion";
import {
  Mouse, Keyboard, Headphones, Mic, Monitor, Cpu, ShieldAlert,
  ArrowRight, PlusCircle,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { OrderTracking } from "@/components/OrderTracking";
import { ProductCard } from "@/components/ProductCard";
import { UserAdCard } from "@/components/UserAdCard";
import { useListProducts } from "@workspace/api-client-react";

const CATEGORIES = [
  { name: "Мыши", icon: Mouse, href: "/devices?category=mice" },
  { name: "Клавиатуры", icon: Keyboard, href: "/devices?category=keyboards" },
  { name: "Аудио", icon: Headphones, href: "/devices?category=audio" },
  { name: "Наушники", icon: Headphones, href: "/devices?category=audio" },
  { name: "Коврики", icon: ShieldAlert, href: "/devices?category=other" },
  { name: "Микрофоны", icon: Mic, href: "/devices?category=audio" },
  { name: "Веб-камеры", icon: Monitor, href: "/devices?category=other" },
  { name: "Компоненты", icon: Cpu, href: "/devices?category=other" },
];

export default function Home() {
  const [, setLocation] = useLocation();

  // devices = type:device, НЕ б/у
  const { data: allDevices, isLoading: devicesLoading } = useListProducts({ type: "device" });
  // fashion = type:fashion, НЕ б/у
  const { data: allFashion, isLoading: fashionLoading } = useListProducts({ type: "fashion" });

  const featuredDevices = (allDevices ?? []).filter((p) => !p.isUserAd).slice(0, 6);
  const featuredFashion = (allFashion ?? []).filter((p) => !p.isUserAd).slice(0, 3);

  // б/у товары из обеих категорий
  const userAdsDevices = (allDevices ?? []).filter((p) => p.isUserAd);
  const userAdsFashion = (allFashion ?? []).filter((p) => p.isUserAd);
  const userAds = [...userAdsDevices, ...userAdsFashion].slice(0, 4);

  return (
    <div className="min-h-screen flex flex-col selection:bg-primary/20 selection:text-primary">
      <Header />

      <main className="flex-1">
        {/* Hero */}
        <section className="relative pt-32 pb-20 md:pt-48 md:pb-32 overflow-hidden">
          <div className="absolute inset-0 z-0">
            <div className="absolute inset-0 bg-background/80 dark:bg-background/90 z-10 backdrop-blur-[2px]" />
            <img
              src="/hero-bg.png"
              alt="Gaming Setup"
              className="w-full h-full object-cover object-center opacity-60"
            />
          </div>

          <div className="container relative z-10 mx-auto px-4 md:px-6">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
              <div className="lg:col-span-7 space-y-8">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.7, ease: "easeOut" }}
                >
                  <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight text-foreground leading-[1.1]">
                    Твоё следующее
                    <br />
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-primary/60">
                      периферийное устройство
                    </span>
                    <br />
                    — здесь.
                  </h1>
                </motion.div>

                <motion.p
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.7, delay: 0.1 }}
                  className="text-lg md:text-xl text-muted-foreground max-w-2xl leading-relaxed"
                >
                  Премиальные девайсы для профессионалов. Бескомпромиссное качество, быстрая доставка по всей России.
                </motion.p>

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.7, delay: 0.2 }}
                  className="flex flex-wrap items-center gap-4 pt-2"
                >
                  <Button
                    size="lg"
                    className="rounded-full px-8 h-14 text-base font-semibold group"
                    onClick={() => setLocation("/devices")}
                    data-testid="btn-hero-catalog"
                  >
                    Каталог
                    <ArrowRight className="ml-2 w-5 h-5 transition-transform group-hover:translate-x-1" />
                  </Button>
                  <Button
                    size="lg"
                    variant="outline"
                    className="rounded-full px-8 h-14 text-base font-semibold bg-background/50 backdrop-blur-sm hover:bg-muted/50 border-border/60"
                    onClick={() => setLocation("/fashion")}
                    data-testid="btn-hero-fashion"
                  >
                    Мода ERD
                  </Button>
                </motion.div>
              </div>

              <motion.div
                initial={{ opacity: 0, scale: 0.95, x: 20 }}
                animate={{ opacity: 1, scale: 1, x: 0 }}
                transition={{ duration: 0.8, delay: 0.3 }}
                className="lg:col-span-5 flex justify-center lg:justify-end"
              >
                <OrderTracking />
              </motion.div>
            </div>
          </div>
        </section>

        {/* Категории */}
        <section className="py-8 border-y border-border/50 bg-muted/10 overflow-hidden">
          <div className="container mx-auto px-4 md:px-6">
            <div
              className="flex overflow-x-auto pb-2 gap-3 snap-x"
              style={{ msOverflowStyle: "none", scrollbarWidth: "none" }}
            >
              {CATEGORIES.map((cat, i) => (
                <button
                  key={i}
                  onClick={() => setLocation(cat.href)}
                  className="flex-shrink-0 flex items-center gap-2 bg-background border border-border/60 hover:border-primary/50 hover:bg-primary/5 rounded-full px-5 py-2.5 text-sm font-medium transition-all snap-center group"
                  data-testid={`btn-category-${cat.name}`}
                >
                  <cat.icon className="w-4 h-4 text-muted-foreground group-hover:text-primary transition-colors" />
                  {cat.name}
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* Топ девайсы */}
        <section className="py-24 bg-background">
          <div className="container mx-auto px-4 md:px-6">
            <div className="flex flex-col md:flex-row items-end justify-between gap-4 mb-12">
              <div>
                <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-2">Девайсы</h2>
                <p className="text-muted-foreground">Топ-уровень для профессионалов</p>
              </div>
              <Button
                variant="link"
                className="text-primary p-0 h-auto font-semibold group"
                onClick={() => setLocation("/devices")}
                data-testid="btn-all-devices"
              >
                Смотреть всё
                <ArrowRight className="ml-1 w-4 h-4 transition-transform group-hover:translate-x-1" />
              </Button>
            </div>

            {devicesLoading ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {Array.from({ length: 6 }).map((_, i) => (
                  <div key={i} className="space-y-3">
                    <Skeleton className="aspect-square rounded-xl" />
                    <Skeleton className="h-4 w-2/3" />
                    <Skeleton className="h-4 w-1/3" />
                  </div>
                ))}
              </div>
            ) : featuredDevices.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {featuredDevices.map((product, i) => (
                  <ProductCard key={product.id} product={product} index={i} />
                ))}
              </div>
            ) : (
              <p className="text-muted-foreground text-center py-12">Нет девайсов</p>
            )}
          </div>
        </section>

        {/* ERD Fashion */}
        {(fashionLoading || featuredFashion.length > 0) && (
          <section className="py-24 bg-foreground text-background">
            <div className="container mx-auto px-4 md:px-6">
              <div className="flex flex-col md:flex-row items-end justify-between gap-4 mb-12">
                <div>
                  <p className="text-xs tracking-[0.3em] uppercase text-background/50 mb-2">Эксклюзивная коллекция</p>
                  <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-2">
                    ENFANTS RICHES DÉPRIMÉS
                  </h2>
                  <p className="text-background/60">Деструктивная роскошь. Только для тех, кто понимает.</p>
                </div>
                <Button
                  variant="outline"
                  className="rounded-full border-background/20 text-background bg-transparent hover:bg-background/10"
                  onClick={() => setLocation("/fashion")}
                  data-testid="btn-all-fashion"
                >
                  Вся коллекция
                  <ArrowRight className="ml-1 w-4 h-4" />
                </Button>
              </div>

              {fashionLoading ? (
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                  {[1, 2, 3].map((i) => (
                    <Skeleton key={i} className="aspect-[3/4] rounded-xl bg-background/10" />
                  ))}
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                  {featuredFashion.map((p) => (
                    <div
                      key={p.id}
                      className="group relative aspect-[3/4] rounded-xl overflow-hidden cursor-pointer"
                      onClick={() => setLocation("/fashion")}
                    >
                      <img
                        src={p.imageUrl}
                        alt={p.name}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                      <div className="absolute bottom-0 left-0 p-5">
                        <p className="text-xs uppercase tracking-widest text-background/60 mb-1">{p.brand}</p>
                        <p className="font-semibold text-background">{p.name}</p>
                        <p className="text-primary font-bold mt-1">
                          {Number(p.price).toLocaleString("ru-RU")} ₽
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </section>
        )}

        {/* Объявления пользователей */}
        <section className="py-24 bg-muted/20 border-t border-border/50">
          <div className="container mx-auto px-4 md:px-6">
            <div className="flex flex-col md:flex-row items-start md:items-end justify-between gap-4 mb-12">
              <div>
                <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-2">Объявления пользователей</h2>
                <p className="text-muted-foreground">Вторичный рынок — проверенные б/у девайсы</p>
              </div>
              <Button className="rounded-full gap-2" data-testid="btn-post-ad">
                <PlusCircle className="w-4 h-4" />
                Разместить объявление
              </Button>
            </div>

            {userAds.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
                {userAds.map((ad, i) => (
                  <UserAdCard
                    key={ad.id}
                    id={String(ad.id)}
                    name={ad.name}
                    price={`${Number(ad.price).toLocaleString("ru-RU")} ₽`}
                    image={ad.imageUrl}
                    condition={ad.condition ?? "Б/У"}
                    sellerName={ad.sellerName ?? "Продавец"}
                    sellerInitials={
                      (ad.sellerName ?? "П")
                        .split(" ")
                        .map((w) => w[0] ?? "")
                        .join("")
                        .slice(0, 2)
                        .toUpperCase()
                    }
                    index={i}
                  />
                ))}
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
                {[
                  { id: "a1", name: "Wooting 60HE+", price: "18 000 ₽", image: "https://images.unsplash.com/photo-1618384887929-16ec33fab9ef?w=400&q=80", condition: "Отличное", sellerName: "Алексей С.", sellerInitials: "АС" },
                  { id: "a2", name: "Finalmouse Starlight Pro", price: "24 500 ₽", image: "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=400&q=80", condition: "Идеальное", sellerName: "Иван В.", sellerInitials: "ИВ" },
                  { id: "a3", name: "Artisan Zero SoftXL", price: "4 000 ₽", image: "https://images.unsplash.com/photo-1592840496694-26d035b52b48?w=400&q=80", condition: "Хорошее", sellerName: "Дмитрий М.", sellerInitials: "ДМ" },
                  { id: "a4", name: "Sennheiser HD 560S", price: "13 000 ₽", image: "https://images.unsplash.com/photo-1546435770-a3e426bf472b?w=400&q=80", condition: "Отличное", sellerName: "Мария К.", sellerInitials: "МК" },
                ].map((ad, i) => (
                  <UserAdCard key={ad.id} {...ad} index={i} />
                ))}
              </div>
            )}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
