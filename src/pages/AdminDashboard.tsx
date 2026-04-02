import { AdminGuard } from "@/components/AdminGuard";
import { AdminNav } from "@/components/AdminNav";
import { useGetAdminStats, getGetAdminStatsQueryKey } from "@workspace/api-client-react";
import { Package, ShoppingCart, DollarSign, MessageSquare, MonitorSpeaker, Shirt } from "lucide-react";

export default function AdminDashboard() {
  const { data: stats } = useGetAdminStats({
    query: { queryKey: getGetAdminStatsQueryKey() }
  });

  return (
    <AdminGuard>
      <div className="flex min-h-screen bg-background">
        <AdminNav />
        <main className="flex-1 p-8 overflow-auto">
          <h1 className="text-3xl font-bold mb-8 tracking-tight">Дашборд</h1>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <StatCard 
              title="Общая выручка" 
              value={stats?.totalRevenue ? `${stats.totalRevenue.toLocaleString("ru-RU")} ₽` : "0 ₽"} 
              icon={<DollarSign className="w-5 h-5 text-green-500" />} 
            />
            <StatCard 
              title="Всего заказов" 
              value={stats?.totalOrders || 0} 
              icon={<ShoppingCart className="w-5 h-5 text-blue-500" />} 
              description={`${stats?.pendingOrders || 0} ожидают`}
            />
            <StatCard 
              title="Товаров в каталоге" 
              value={stats?.totalProducts || 0} 
              icon={<Package className="w-5 h-5 text-orange-500" />} 
            />
            <StatCard 
              title="Открытые тикеты" 
              value={stats?.openSupportTickets || 0} 
              icon={<MessageSquare className="w-5 h-5 text-red-500" />} 
            />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="border rounded-xl p-6 bg-card">
              <h2 className="font-semibold text-lg mb-4 flex items-center"><MonitorSpeaker className="mr-2 w-5 h-5" /> Девайсы</h2>
              <div className="text-3xl font-bold">{stats?.totalDevices || 0}</div>
              <p className="text-sm text-muted-foreground mt-1">Активных позиций в каталоге</p>
            </div>
            <div className="border rounded-xl p-6 bg-card">
              <h2 className="font-semibold text-lg mb-4 flex items-center"><Shirt className="mr-2 w-5 h-5" /> Одежда</h2>
              <div className="text-3xl font-bold">{stats?.totalFashionItems || 0}</div>
              <p className="text-sm text-muted-foreground mt-1">Активных позиций в каталоге</p>
            </div>
          </div>
        </main>
      </div>
    </AdminGuard>
  );
}

function StatCard({ title, value, icon, description }: { title: string, value: string | number, icon: React.ReactNode, description?: string }) {
  return (
    <div className="border rounded-xl p-6 bg-card shadow-sm">
      <div className="flex justify-between items-start mb-4">
        <h3 className="font-medium text-muted-foreground">{title}</h3>
        <div className="p-2 bg-muted/50 rounded-lg">{icon}</div>
      </div>
      <div className="text-3xl font-bold tracking-tight">{value}</div>
      {description && <p className="text-sm text-muted-foreground mt-2">{description}</p>}
    </div>
  );
}
