import { useState } from "react";
import { AdminGuard } from "@/components/AdminGuard";
import { AdminNav } from "@/components/AdminNav";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Dialog, DialogContent, DialogHeader, DialogTitle,
} from "@/components/ui/dialog";
import { useListOrders, useUpdateOrderStatus, getListOrdersQueryKey } from "@workspace/api-client-react";
import { useQueryClient } from "@tanstack/react-query";
import { useToast } from "@/hooks/use-toast";
import { Eye } from "lucide-react";

const STATUS_OPTIONS = [
  { value: "pending", label: "Ожидает", color: "bg-yellow-500/10 text-yellow-600 border-yellow-500/20" },
  { value: "processing", label: "Обработка", color: "bg-blue-500/10 text-blue-600 border-blue-500/20" },
  { value: "shipped", label: "Отправлен", color: "bg-purple-500/10 text-purple-600 border-purple-500/20" },
  { value: "delivered", label: "Доставлен", color: "bg-green-500/10 text-green-600 border-green-500/20" },
  { value: "cancelled", label: "Отменён", color: "bg-red-500/10 text-red-600 border-red-500/20" },
];

function statusLabel(v: string) {
  return STATUS_OPTIONS.find(s => s.value === v)?.label ?? v;
}
function statusColor(v: string) {
  return STATUS_OPTIONS.find(s => s.value === v)?.color ?? "";
}

function AdminOrdersInner() {
  const { data: orders, isLoading } = useListOrders({ query: { refetchInterval: 15000 } });
  const updateOrderStatus = useUpdateOrderStatus();
  const queryClient = useQueryClient();
  const { toast } = useToast();
  const [viewOrder, setViewOrder] = useState<NonNullable<typeof orders>[number] | null>(null);

  function handleStatus(id: number, status: string) {
    updateOrderStatus.mutate({ id, data: { status } }, {
      onSuccess: () => {
        queryClient.invalidateQueries({ queryKey: getListOrdersQueryKey() });
        toast({ title: "Статус обновлён" });
      },
    });
  }

  return (
    <div className="flex h-screen bg-background overflow-hidden">
      <AdminNav />
      <div className="flex-1 overflow-y-auto">
        <div className="p-8">
          <h1 className="text-2xl font-bold mb-6">Заказы</h1>
          {isLoading ? (
            <div className="space-y-3">{[1,2,3].map(i => <Skeleton key={i} className="h-16 rounded-xl" />)}</div>
          ) : !orders || orders.length === 0 ? (
            <div className="text-center py-20 text-muted-foreground">Заказов пока нет</div>
          ) : (
            <div className="rounded-xl border border-border overflow-hidden">
              <table className="w-full">
                <thead className="bg-muted/50">
                  <tr className="text-xs uppercase text-muted-foreground">
                    <th className="text-left p-4">№</th>
                    <th className="text-left p-4">Клиент</th>
                    <th className="text-left p-4">Сумма</th>
                    <th className="text-left p-4">Доставка</th>
                    <th className="text-left p-4">Статус</th>
                    <th className="text-left p-4">Дата</th>
                    <th className="text-right p-4">Действия</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {orders.map((order) => (
                    <tr key={order.id} className="hover:bg-muted/30 transition-colors">
                      <td className="p-4 font-mono text-sm">#{order.id}</td>
                      <td className="p-4">
                        <p className="font-medium text-sm">{order.customerName}</p>
                        <p className="text-xs text-muted-foreground">{order.customerEmail}</p>
                      </td>
                      <td className="p-4 font-medium">{Number(order.totalAmount).toLocaleString("ru-RU")} ₽</td>
                      <td className="p-4 text-sm text-muted-foreground capitalize">{order.deliveryMethod}</td>
                      <td className="p-4">
                        <select
                          value={order.status}
                          onChange={(e) => handleStatus(order.id, e.target.value)}
                          className="text-xs rounded-full border border-border bg-background px-2 py-1"
                          data-testid={`select-status-${order.id}`}
                        >
                          {STATUS_OPTIONS.map(s => (
                            <option key={s.value} value={s.value}>{s.label}</option>
                          ))}
                        </select>
                      </td>
                      <td className="p-4 text-sm text-muted-foreground">
                        {new Date(order.createdAt).toLocaleDateString("ru-RU")}
                      </td>
                      <td className="p-4 text-right">
                        <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => setViewOrder(order)} data-testid={`btn-view-order-${order.id}`}>
                          <Eye className="w-4 h-4" />
                        </Button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>

      <Dialog open={!!viewOrder} onOpenChange={() => setViewOrder(null)}>
        <DialogContent className="max-w-lg">
          <DialogHeader>
            <DialogTitle>Заказ #{viewOrder?.id}</DialogTitle>
          </DialogHeader>
          {viewOrder && (
            <div className="space-y-3 text-sm">
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <p className="text-muted-foreground">Клиент</p>
                  <p className="font-medium">{viewOrder.customerName}</p>
                </div>
                <div>
                  <p className="text-muted-foreground">Телефон</p>
                  <p className="font-medium">{viewOrder.customerPhone || "—"}</p>
                </div>
                <div>
                  <p className="text-muted-foreground">Email</p>
                  <p className="font-medium">{viewOrder.customerEmail || "—"}</p>
                </div>
                <div>
                  <p className="text-muted-foreground">Доставка</p>
                  <p className="font-medium capitalize">{viewOrder.deliveryMethod}</p>
                </div>
              </div>
              <div>
                <p className="text-muted-foreground">Адрес</p>
                <p className="font-medium">{viewOrder.deliveryAddress}, {viewOrder.deliveryCity} {viewOrder.deliveryPostalCode}</p>
              </div>
              {viewOrder.notes && (
                <div>
                  <p className="text-muted-foreground">Комментарий</p>
                  <p>{viewOrder.notes}</p>
                </div>
              )}
              <div>
                <p className="text-muted-foreground mb-1">Товары</p>
                <pre className="text-xs bg-muted p-3 rounded-lg overflow-auto max-h-32">{viewOrder.items}</pre>
              </div>
              <div className="flex justify-between font-bold border-t border-border pt-3">
                <span>Итого</span>
                <span>{Number(viewOrder.totalAmount).toLocaleString("ru-RU")} ₽</span>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}

export default function AdminOrders() {
  return <AdminGuard><AdminOrdersInner /></AdminGuard>;
}
