import { Link, useLocation } from "wouter";
import { Search, ShoppingBag, User, Moon, Sun, Lock } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { useTheme } from "@/components/ThemeProvider";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useState } from "react";

export function Header() {
  const { cartCount } = useCart();
  const { theme, setTheme } = useTheme();
  const [, setLocation] = useLocation();
  const [search, setSearch] = useState("");

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (search.trim()) {
      setLocation(`/devices?search=${encodeURIComponent(search)}`);
    }
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between gap-4">
        <div className="flex items-center gap-6 md:gap-10">
          <Link href="/" className="font-bold text-xl tracking-tight uppercase">
            NORS
          </Link>
          <nav className="hidden md:flex gap-6">
            <Link href="/" className="text-sm font-medium transition-colors hover:text-primary">Маркетплейс</Link>
            <Link href="/fashion" className="text-sm font-medium transition-colors hover:text-primary">Fashion</Link>
            <Link href="/devices?category=mice" className="text-sm font-medium transition-colors hover:text-primary">Мыши</Link>
            <Link href="/devices?category=keyboards" className="text-sm font-medium transition-colors hover:text-primary">Клавиатуры</Link>
            <Link href="/devices?category=audio" className="text-sm font-medium transition-colors hover:text-primary">Аудио</Link>
          </nav>
        </div>

        <div className="flex flex-1 items-center justify-end gap-2 md:gap-4">
          <form onSubmit={handleSearch} className="hidden lg:flex relative w-full max-w-sm">
            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input
              type="search"
              placeholder="Поиск товаров..."
              className="w-full bg-muted shadow-none appearance-none pl-8 rounded-md"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              data-testid="input-search"
            />
          </form>

          <Button 
            variant="ghost" 
            size="icon"
            onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
            data-testid="button-theme-toggle"
          >
            {theme === "dark" ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
          </Button>

          <Button variant="ghost" size="icon" asChild>
            <Link href="/support" data-testid="link-support">
              <User className="h-5 w-5" />
            </Link>
          </Button>

          <Button variant="outline" size="icon" className="relative" asChild>
            <Link href="/cart" data-testid="link-cart">
              <ShoppingBag className="h-5 w-5" />
              {cartCount > 0 && (
                <span className="absolute -right-2 -top-2 flex h-5 w-5 items-center justify-center rounded-full bg-primary text-[10px] font-bold text-primary-foreground">
                  {cartCount}
                </span>
              )}
            </Link>
          </Button>
          
          <Link href="/admin" data-testid="link-admin" className="ml-2 text-muted-foreground hover:text-foreground">
            <Lock className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </header>
  );
}
