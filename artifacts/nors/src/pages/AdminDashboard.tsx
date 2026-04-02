import { AdminGuard } from "@/components/AdminGuard";
import { AdminNav } from "@/components/AdminNav";
import { useGetAdminStats } from "@workspace/api-client-react";
import { Package, ShoppingBag, MessageCircle, TrendingUp } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

function StatsCard({ icon: Icon, label, value, color }: {
  icon: React.ElementType;
  label: string;
  value: string | number;
  color: string;
}) {
  return (
    <Card>
      <CardContent className="p-6 flex items-center gap-4">
        <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${color}`}>
          <Icon className="w-6 h-6" />
        </div>
        <div>
          <p className="text-sm text-muted-foreground">{label}</p>
          <p className="text-2xl font-bold mt-0.5">{value}</p>
        </div>
      </CardContent>
    </Card>
  );
}

function AdminDashboardInner() {
  const { data: stats } = useGetAdminStats(
    {},
    { query: { refetchInterval: 15000 } }
  );

  return (
    <div className="flex h-screen bg-background overflow-hidden">
      <AdminNav />
      <div className="flex-1 overflow-y-auto">
        <div className="p-8">
          <h1 className="text-2xl font-bold mb-8">Дашборд</h1>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
            <StatsCard icon={Package} label="Товаров" value={stats?.products ?? "—"} color="bg-blue-500/10 text-blue-500" />
            <StatsCard icon={ShoppingBag} label="Заказов" value={stats?.orders ?? "—"} color="bg-green-500/10 text-green-500" />
            <StatsCard icon={MessageCircle} label="Сообщений поддержки" value={stats?.supportMessages ?? "—"} color="bg-purple-500/10 text-purple-500" />
            <StatsCard icon={TrendingUp} label="Выручка" value={stats?.totalRevenue ? `${Number(stats.totalRevenue).toLocaleString("ru-RU")} ₽` : "—"} color="bg-amber-500/10 text-amber-500" />
          </div>
          <div className="rounded-xl border border-border p-6 bg-card">
            <h2 className="font-semibold mb-4">Добро пожаловать в панель управления Nors</h2>
            <p className="text-muted-foreground text-sm">Используйте меню слева для управления товарами, заказами, поддержкой и способами оплаты.</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function AdminDashboard() {
  return (
    <AdminGuard>
      <AdminDashboardInner />
    </AdminGuard>
  );
}
