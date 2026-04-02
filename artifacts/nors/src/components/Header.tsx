import { useState, useEffect } from "react";
import { Link, useLocation } from "wouter";
import { Search, User, ShoppingCart, Moon, Sun, Menu, Lock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useTheme } from "@/components/ThemeProvider";
import { useCart } from "@/context/CartContext";

const NAV_LINKS = [
  { name: "Мыши", href: "/devices?category=mice" },
  { name: "Клавиатуры", href: "/devices?category=keyboards" },
  { name: "Аудио", href: "/devices?category=audio" },
  { name: "Мода", href: "/fashion" },
  { name: "Маркетплейс", href: "/" },
];

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const { theme, setTheme } = useTheme();
  const { cartCount } = useCart();
  const [, setLocation] = useLocation();
  const [searchValue, setSearchValue] = useState("");

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  function handleSearch(e: React.KeyboardEvent<HTMLInputElement>) {
    if (e.key === "Enter" && searchValue.trim()) {
      setLocation(`/devices?search=${encodeURIComponent(searchValue.trim())}`);
    }
  }

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 border-b border-transparent ${
        scrolled
          ? "bg-background/80 backdrop-blur-xl border-border shadow-sm py-2"
          : "bg-transparent py-4"
      }`}
    >
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex items-center justify-between gap-4 md:gap-8">
          <Link href="/" className="flex items-center gap-1 group" data-testid="link-home">
            <span className="text-2xl font-bold tracking-tight text-foreground transition-colors group-hover:text-primary">
              N<span className="text-primary">O</span>RS
            </span>
          </Link>

          <div className="hidden md:flex flex-1 max-w-2xl relative">
            <div className="relative w-full group">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground group-focus-within:text-primary transition-colors" />
              <Input
                type="search"
                placeholder="Искать товары, бренды, категории..."
                className="w-full pl-10 pr-4 bg-muted/50 border-transparent focus-visible:bg-background focus-visible:ring-primary/20 focus-visible:border-primary rounded-full transition-all"
                value={searchValue}
                onChange={(e) => setSearchValue(e.target.value)}
                onKeyDown={handleSearch}
                data-testid="input-search"
              />
            </div>
          </div>

          <div className="flex items-center gap-2">
            <Button
              variant="ghost"
              size="icon"
              className="rounded-full"
              onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
              data-testid="btn-theme-toggle"
            >
              <Sun className="h-5 w-5 rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" />
              <Moon className="absolute h-5 w-5 rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" />
            </Button>
            <Button
              variant="ghost"
              size="icon"
              className="rounded-full hidden sm:flex"
              onClick={() => setLocation("/support")}
              data-testid="btn-profile"
            >
              <User className="h-5 w-5" />
            </Button>
            <Button
              variant="ghost"
              size="icon"
              className="rounded-full relative"
              onClick={() => setLocation("/cart")}
              data-testid="btn-cart"
            >
              <ShoppingCart className="h-5 w-5" />
              {cartCount > 0 && (
                <span className="absolute top-1 right-1 flex h-4 w-4 items-center justify-center rounded-full bg-primary text-[10px] font-medium text-primary-foreground">
                  {cartCount > 9 ? "9+" : cartCount}
                </span>
              )}
            </Button>
            <Button
              variant="ghost"
              size="icon"
              className="rounded-full hidden md:flex"
              onClick={() => setLocation("/admin")}
              data-testid="btn-admin"
            >
              <Lock className="h-4 w-4" />
            </Button>
            <Button variant="ghost" size="icon" className="md:hidden rounded-full" data-testid="btn-mobile-menu">
              <Menu className="h-5 w-5" />
            </Button>
          </div>
        </div>

        <nav className="hidden md:flex items-center justify-center gap-8 mt-4 pt-4 border-t border-border/50">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors relative after:absolute after:bottom-0 after:left-0 after:h-[2px] after:w-0 after:bg-primary after:transition-all hover:after:w-full pb-1"
              data-testid={`link-nav-${link.name}`}
            >
              {link.name}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
