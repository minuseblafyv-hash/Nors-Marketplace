import { Link, useLocation } from "wouter";
import { LayoutDashboard, Package, ShoppingBag, MessageCircle, CreditCard, LogOut } from "lucide-react";
import { cn } from "@/lib/utils";

const links = [
  { href: "/admin/dashboard", label: "Дашборд", icon: LayoutDashboard },
  { href: "/admin/products", label: "Товары", icon: Package },
  { href: "/admin/orders", label: "Заказы", icon: ShoppingBag },
  { href: "/admin/support", label: "Поддержка", icon: MessageCircle },
  { href: "/admin/payments", label: "Оплата", icon: CreditCard },
];

export function AdminNav() {
  const [location] = useLocation();

  function handleLogout() {
    localStorage.removeItem("admin_token");
    window.location.href = "/admin";
  }

  return (
    <aside className="w-56 shrink-0 bg-card border-r border-border flex flex-col">
      <div className="p-6 border-b border-border">
        <Link href="/" className="text-xl font-bold">
          N<span className="text-primary">O</span>RS
        </Link>
        <p className="text-xs text-muted-foreground mt-1">Панель администратора</p>
      </div>
      <nav className="flex-1 p-3 space-y-1">
        {links.map((link) => {
          const Icon = link.icon;
          const active = location === link.href || location.startsWith(link.href + "/");
          return (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                "flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors",
                active
                  ? "bg-primary text-primary-foreground"
                  : "text-muted-foreground hover:text-foreground hover:bg-muted"
              )}
              data-testid={`admin-nav-${link.label}`}
            >
              <Icon className="w-4 h-4" />
              {link.label}
            </Link>
          );
        })}
      </nav>
      <div className="p-3 border-t border-border">
        <button
          onClick={handleLogout}
          className="flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-muted w-full transition-colors"
          data-testid="btn-admin-logout"
        >
          <LogOut className="w-4 h-4" />
          Выйти
        </button>
      </div>
    </aside>
  );
}
