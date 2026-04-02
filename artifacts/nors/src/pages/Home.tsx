import { motion } from "framer-motion";
import { Mouse, Keyboard, Headphones, Mic, Monitor, Cpu, ShieldAlert, ArrowRight, PlusCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { OrderTracking } from "@/components/OrderTracking";
import { ProductCard } from "@/components/ProductCard";
import { UserAdCard } from "@/components/UserAdCard";

const CATEGORIES = [
  { name: "Мыши", icon: Mouse },
  { name: "Клавиатуры", icon: Keyboard },
  { name: "Гарнитуры", icon: Headphones },
  { name: "Наушники", icon: Headphones },
  { name: "Коврики", icon: ShieldAlert },
  { name: "Микрофоны", icon: Mic },
  { name: "Веб-камеры", icon: Monitor },
  { name: "Компоненты", icon: Cpu },
];

const PRODUCTS = [
  {
    id: "p1",
    name: "G Pro X Superlight 2",
    brand: "Logitech",
    price: "16 990 ₽",
    image: "/products/mouse-1.png",
    rating: 4.8,
    inStock: true,
  },
  {
    id: "p2",
    name: "DeathAdder V3 Pro",
    brand: "Razer",
    price: "12 490 ₽",
    image: "/products/mouse-2.png",
    rating: 4.9,
    inStock: true,
  },
  {
    id: "p3",
    name: "Apex Pro TKL Wireless",
    brand: "SteelSeries",
    price: "22 990 ₽",
    image: "/products/keyboard-1.png",
    rating: 4.7,
    inStock: true,
  },
  {
    id: "p4",
    name: "Cloud Alpha Wireless",
    brand: "HyperX",
    price: "14 990 ₽",
    image: "/products/headset-1.png",
    rating: 4.6,
    inStock: true,
  },
  {
    id: "p5",
    name: "X2V2 Mini",
    brand: "Pulsar",
    price: "9 990 ₽",
    image: "/products/mouse-3.png",
    rating: 4.8,
    inStock: true,
  },
  {
    id: "p6",
    name: "EC2-CW Wireless",
    brand: "Zowie",
    price: "11 490 ₽",
    image: "/products/mouse-4.png",
    rating: 4.5,
    inStock: true,
  },
];

const USER_ADS = [
  {
    id: "a1",
    name: "Wooting 60HE+",
    price: "18 000 ₽",
    image: "/products/keyboard-1.png",
    condition: "Отличное",
    sellerName: "Алексей С.",
    sellerInitials: "АС",
  },
  {
    id: "a2",
    name: "Finalmouse Starlight Pro",
    price: "24 500 ₽",
    image: "/products/mouse-3.png",
    condition: "Идеальное",
    sellerName: "Иван В.",
    sellerInitials: "ИВ",
  },
  {
    id: "a3",
    name: "Artisan Zero",
    price: "4 000 ₽",
    image: "/products/mouse-1.png",
    condition: "Хорошее",
    sellerName: "Дмитрий М.",
    sellerInitials: "ДМ",
  },
  {
    id: "a4",
    name: "Sennheiser HD 560S",
    price: "13 000 ₽",
    image: "/products/headset-1.png",
    condition: "Отличное",
    sellerName: "Мария К.",
    sellerInitials: "МК",
  },
];

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col selection:bg-primary/20 selection:text-primary">
      <Header />
      
      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative pt-32 pb-20 md:pt-48 md:pb-32 overflow-hidden">
          <div className="absolute inset-0 z-0">
            <div className="absolute inset-0 bg-background/80 dark:bg-background/90 z-10 backdrop-blur-[2px]" />
            <img src="/hero-bg.png" alt="Gaming Setup" className="w-full h-full object-cover object-center opacity-60" />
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
                    Твоё следующее<br />
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-primary/60">
                      периферийное устройство
                    </span><br />
                    — здесь.
                  </h1>
                </motion.div>
                
                <motion.p
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.7, delay: 0.1, ease: "easeOut" }}
                  className="text-lg md:text-xl text-muted-foreground max-w-2xl leading-relaxed"
                >
                  Премиальные девайсы для профессионалов. Бескомпромиссное качество, быстрая доставка по всей России и уверенность в каждом клике.
                </motion.p>
                
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.7, delay: 0.2, ease: "easeOut" }}
                  className="flex flex-wrap items-center gap-4 pt-2"
                >
                  <Button size="lg" className="rounded-full px-8 h-14 text-base font-semibold group">
                    Каталог
                    <ArrowRight className="ml-2 w-5 h-5 transition-transform group-hover:translate-x-1" />
                  </Button>
                  <Button size="lg" variant="outline" className="rounded-full px-8 h-14 text-base font-semibold bg-background/50 backdrop-blur-sm hover:bg-muted/50 border-border/60">
                    Маркетплейс
                  </Button>
                </motion.div>
              </div>
              
              <motion.div
                initial={{ opacity: 0, scale: 0.95, x: 20 }}
                animate={{ opacity: 1, scale: 1, x: 0 }}
                transition={{ duration: 0.8, delay: 0.3, ease: "easeOut" }}
                className="lg:col-span-5 flex justify-center lg:justify-end"
              >
                <OrderTracking />
              </motion.div>
            </div>
          </div>
        </section>

        {/* Categories Strip */}
        <section className="py-8 border-y border-border/50 bg-muted/10 overflow-hidden">
          <div className="container mx-auto px-4 md:px-6">
            <div className="flex overflow-x-auto pb-4 -mb-4 hide-scrollbar gap-3 snap-x">
              {CATEGORIES.map((category, i) => (
                <button
                  key={category.name}
                  className="flex-shrink-0 flex items-center gap-2 bg-background border border-border/60 hover:border-primary/50 hover:bg-primary/5 rounded-full px-5 py-2.5 text-sm font-medium transition-all duration-300 snap-center group"
                >
                  <category.icon className="w-4 h-4 text-muted-foreground group-hover:text-primary transition-colors" />
                  {category.name}
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* Featured Products */}
        <section className="py-24 bg-background">
          <div className="container mx-auto px-4 md:px-6">
            <div className="flex flex-col md:flex-row items-end md:items-end justify-between gap-4 mb-12">
              <div>
                <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-2">Рекомендуем для вас</h2>
                <p className="text-muted-foreground">Тщательно отобранные девайсы топ-уровня</p>
              </div>
              <Button variant="link" className="text-primary p-0 h-auto font-semibold group">
                Смотреть всё
                <ArrowRight className="ml-1 w-4 h-4 transition-transform group-hover:translate-x-1" />
              </Button>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
              {PRODUCTS.map((product, i) => (
                <ProductCard key={product.id} {...product} index={i} />
              ))}
            </div>
          </div>
        </section>

        {/* User Marketplace */}
        <section className="py-24 bg-muted/20 border-t border-border/50">
          <div className="container mx-auto px-4 md:px-6">
            <div className="flex flex-col md:flex-row items-start md:items-end justify-between gap-4 mb-12">
              <div>
                <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-2">Объявления пользователей</h2>
                <p className="text-muted-foreground">Вторичный рынок проверенных девайсов</p>
              </div>
              <Button className="rounded-full gap-2">
                <PlusCircle className="w-4 h-4" />
                Разместить объявление
              </Button>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
              {USER_ADS.map((ad, i) => (
                <UserAdCard key={ad.id} {...ad} index={i} />
              ))}
            </div>
            
            <div className="mt-10 text-center">
              <Button variant="outline" className="rounded-full px-8">
                Все объявления (142)
              </Button>
            </div>
          </div>
        </section>
      </main>

      <Footer />
      
      <style>{`
        .hide-scrollbar::-webkit-scrollbar {
          display: none;
        }
        .hide-scrollbar {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}</style>
    </div>
  );
}
