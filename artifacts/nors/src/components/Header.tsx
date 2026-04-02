import { useState, useEffect } from "react";
import { Link } from "wouter";
import { Search, User, ShoppingCart, Moon, Sun, Menu } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useTheme } from "@/components/ThemeProvider";
import { CartDrawer } from "./CartDrawer";

const NAV_LINKS = [
  { name: "Мыши", href: "/#mice" },
  { name: "Клавиатуры", href: "/#keyboards" },
  { name: "Аудио", href: "/#audio" },
  { name: "Блог", href: "/#blog" },
  { name: "Маркетплейс", href: "/#marketplace" },
];

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const { theme, setTheme } = useTheme();
  const [cartOpen, setCartOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 border-b border-transparent ${
          scrolled
            ? "bg-background/80 backdrop-blur-xl border-border shadow-sm py-2"
            : "bg-transparent py-4"
        }`}
      >
        <div className="container mx-auto px-4 md:px-6">
          <div className="flex items-center justify-between gap-4 md:gap-8">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-1 group" data-testid="link-home">
              <span className="text-2xl font-bold tracking-tight text-foreground transition-colors group-hover:text-primary">
                N<span className="text-primary">O</span>RS
              </span>
            </Link>

            {/* Search */}
            <div className="hidden md:flex flex-1 max-w-2xl relative">
              <div className="relative w-full group">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground group-focus-within:text-primary transition-colors" />
                <Input
                  type="search"
                  placeholder="Искать товары, бренды, категории..."
                  className="w-full pl-10 pr-4 bg-muted/50 border-transparent focus-visible:bg-background focus-visible:ring-primary/20 focus-visible:border-primary rounded-full transition-all"
                  data-testid="input-search"
                />
              </div>
            </div>

            {/* Actions */}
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
                <span className="sr-only">Toggle theme</span>
              </Button>
              <Button variant="ghost" size="icon" className="rounded-full hidden sm:flex" data-testid="btn-profile">
                <User className="h-5 w-5" />
              </Button>
              <Button
                variant="ghost"
                size="icon"
                className="rounded-full relative"
                onClick={() => setCartOpen(true)}
                data-testid="btn-cart"
              >
                <ShoppingCart className="h-5 w-5" />
                <span className="absolute top-1 right-1 flex h-4 w-4 items-center justify-center rounded-full bg-primary text-[10px] font-medium text-primary-foreground">
                  3
                </span>
              </Button>
              <Button variant="ghost" size="icon" className="md:hidden rounded-full" data-testid="btn-mobile-menu">
                <Menu className="h-5 w-5" />
              </Button>
            </div>
          </div>

          {/* Navigation */}
          <nav className="hidden md:flex items-center justify-center gap-8 mt-4 pt-4 border-t border-border/50">
            {NAV_LINKS.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors relative after:absolute after:bottom-0 after:left-0 after:h-[2px] after:w-0 after:bg-primary after:transition-all hover:after:w-full pb-1"
                data-testid={`link-nav-${link.name}`}
              >
                {link.name}
              </a>
            ))}
          </nav>
        </div>
      </header>
      <CartDrawer open={cartOpen} onOpenChange={setCartOpen} />
    </>
  );
}
