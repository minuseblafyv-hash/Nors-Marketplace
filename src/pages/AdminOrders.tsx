import { AdminGuard } from "@/components/AdminGuard";
import { AdminNav } from "@/components/AdminNav";
import { useListOrders, useUpdateOrderStatus, getListOrdersQueryKey } from "@workspace/api-client-react";
import { useQueryClient } from "@tanstack/react-query";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { format } from "date-fns";
import { ru } from "date-fns/locale";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";

const statusColors: Record<string, string> = {
  pending: "bg-yellow-500/10 text-yellow-600 hover:bg-yellow-500/20",
  confirmed: "bg-blue-500/10 text-blue-600 hover:bg-blue-500/20",
  shipped: "bg-purple-500/10 text-purple-600 hover:bg-purple-500/20",
  delivered: "bg-green-500/10 text-green-600 hover:bg-green-500/20",
  cancelled: "bg-red-500/10 text-red-600 hover:bg-red-500/20",
};

const statusNames: Record<string, string> = {
  pending: "Ожидает",
  confirmed: "Подтвержден",
  shipped: "Отправлен",
  delivered: "Доставлен",
  cancelled: "Отменен",
};

export default function AdminOrders() {
  const queryClient = useQueryClient();
  const { toast } = useToast();
  const { data: orders } = useListOrders({ query: { queryKey: getListOrdersQueryKey() } });
  
  const updateStatusMutation = useUpdateOrderStatus({
    mutation: {
      onSuccess: () => {
        queryClient.invalidateQueries({ queryKey: getListOrdersQueryKey() });
        toast({ title: "Статус обновлен" });
      }
    }
  });

  const handleStatusChange = (id: number, status: any) => {
    updateStatusMutation.mutate({ id, data: { status } });
  };

  const handleTrackUpdate = (id: number, status: any, trackingNumber: string) => {
    updateStatusMutation.mutate({ id, data: { status, trackingNumber } });
  };

  return (
    <AdminGuard>
      <div className="flex min-h-screen bg-background">
        <AdminNav />
        <main className="flex-1 p-8 overflow-auto">
          <h1 className="text-3xl font-bold mb-8 tracking-tight">Заказы</h1>
          
          <div className="bg-card border rounded-xl shadow-sm overflow-hidden">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="w-20">ID</TableHead>
                  <TableHead>Дата</TableHead>
                  <TableHead>Клиент</TableHead>
                  <TableHead>Сумма</TableHead>
                  <TableHead>Статус</TableHead>
                  <TableHead>Трек-номер</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {orders?.map(order => (
                  <TableRow key={order.id}>
                    <TableCell className="font-mono font-medium">#{order.id}</TableCell>
                    <TableCell>{format(new Date(order.createdAt), "dd.MM.yyyy HH:mm")}</TableCell>
                    <TableCell>
                      <div className="font-medium">{order.customerName}</div>
                      <div className="text-xs text-muted-foreground">{order.customerPhone}</div>
                    </TableCell>
                    <TableCell className="font-bold">{order.totalAmount.toLocaleString("ru-RU")} ₽</TableCell>
                    <TableCell>
                      <Select 
                        value={order.status} 
                        onValueChange={(v) => handleStatusChange(order.id, v)}
                      >
                        <SelectTrigger className={`h-8 w-[140px] border-0 ${statusColors[order.status]}`}>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="pending">Ожидает</SelectItem>
                          <SelectItem value="confirmed">Подтвержден</SelectItem>
                          <SelectItem value="shipped">Отправлен</SelectItem>
                          <SelectItem value="delivered">Доставлен</SelectItem>
                          <SelectItem value="cancelled">Отменен</SelectItem>
                        </SelectContent>
                      </Select>
                    </TableCell>
                    <TableCell>
                      <TrackInput 
                        order={order} 
                        onSave={(track) => handleTrackUpdate(order.id, order.status, track)} 
                      />
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </main>
      </div>
    </AdminGuard>
  );
}

function TrackInput({ order, onSave }: { order: any, onSave: (t: string) => void }) {
  const [val, setVal] = useState(order.trackingNumber || "");
  return (
    <div className="flex items-center gap-2 max-w-[200px]">
      <Input 
        size={1} 
        className="h-8 text-xs font-mono" 
        placeholder="Трек..." 
        value={val} 
        onChange={e => setVal(e.target.value)} 
      />
      <Button 
        size="sm" 
        variant="ghost" 
        className="h-8 px-2 text-xs" 
        onClick={() => onSave(val)}
        disabled={val === (order.trackingNumber || "")}
      >
        Сохранить
      </Button>
    </div>
  );
}
