import { Link, useLocation } from "wouter";
import { LayoutDashboard, Package, ShoppingCart, MessageSquare, CreditCard, LogOut } from "lucide-react";
import { Button } from "@/components/ui/button";

const navItems = [
  { href: "/admin/dashboard", label: "Дашборд", icon: LayoutDashboard },
  { href: "/admin/products", label: "Товары", icon: Package },
  { href: "/admin/orders", label: "Заказы", icon: ShoppingCart },
  { href: "/admin/support", label: "Поддержка", icon: MessageSquare },
  { href: "/admin/payments", label: "Способы оплаты", icon: CreditCard },
];

export function AdminNav() {
  const [location, setLocation] = useLocation();

  const handleLogout = () => {
    localStorage.removeItem("admin_token");
    setLocation("/admin");
  };

  return (
    <aside className="w-64 border-r min-h-[calc(100vh-4rem)] bg-muted/20 flex flex-col shrink-0">
      <div className="p-4 border-b h-16 flex items-center">
        <Link href="/" className="font-bold text-lg tracking-tight uppercase px-3">NORS ADMIN</Link>
      </div>
      <nav className="p-4 space-y-1 flex-1">
        {navItems.map((item) => {
          const isActive = location === item.href;
          return (
            <Link key={item.href} href={item.href}>
              <span className={`flex items-center gap-3 px-3 py-2.5 rounded-md text-sm font-medium transition-colors ${
                isActive 
                  ? "bg-primary text-primary-foreground" 
                  : "text-muted-foreground hover:bg-muted hover:text-foreground"
              }`}>
                <item.icon className="h-4 w-4" />
                {item.label}
              </span>
            </Link>
          );
        })}
      </nav>
      <div className="p-4 border-t">
        <Button variant="ghost" className="w-full justify-start text-destructive hover:text-destructive hover:bg-destructive/10" onClick={handleLogout} data-testid="button-admin-logout">
          <LogOut className="h-4 w-4 mr-2" />
          Выйти
        </Button>
      </div>
    </aside>
  );
}
