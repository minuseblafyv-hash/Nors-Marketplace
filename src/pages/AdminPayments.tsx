import { useState } from "react";
import { AdminGuard } from "@/components/AdminGuard";
import { AdminNav } from "@/components/AdminNav";
import { useListPaymentMethods, useCreatePaymentMethod, useUpdatePaymentMethod, useDeletePaymentMethod, getListPaymentMethodsQueryKey } from "@workspace/api-client-react";
import { useQueryClient } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Sheet, SheetContent, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { Edit, Trash2, Plus, CreditCard, Banknote, Bitcoin, Wallet } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { Badge } from "@/components/ui/badge";

export default function AdminPayments() {
  const queryClient = useQueryClient();
  const { toast } = useToast();
  const [isSheetOpen, setIsSheetOpen] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);

  const { data: methods } = useListPaymentMethods({ query: { queryKey: getListPaymentMethodsQueryKey() } });

  const [formData, setFormData] = useState({
    name: "",
    type: "card" as any,
    details: "",
    instructions: "",
    isActive: true
  });

  const createMutation = useCreatePaymentMethod({
    mutation: { onSuccess: () => { queryClient.invalidateQueries({ queryKey: getListPaymentMethodsQueryKey() }); setIsSheetOpen(false); } }
  });

  const updateMutation = useUpdatePaymentMethod({
    mutation: { onSuccess: () => { queryClient.invalidateQueries({ queryKey: getListPaymentMethodsQueryKey() }); setIsSheetOpen(false); } }
  });

  const deleteMutation = useDeletePaymentMethod({
    mutation: { onSuccess: () => { queryClient.invalidateQueries({ queryKey: getListPaymentMethodsQueryKey() }); } }
  });

  const openCreate = () => {
    setEditingId(null);
    setFormData({ name: "", type: "card", details: "", instructions: "", isActive: true });
    setIsSheetOpen(true);
  };

  const openEdit = (m: any) => {
    setEditingId(m.id);
    setFormData({ name: m.name, type: m.type as any, details: m.details, instructions: m.instructions || "", isActive: m.isActive });
    setIsSheetOpen(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingId) updateMutation.mutate({ id: editingId, data: formData });
    else createMutation.mutate({ data: formData });
  };

  return (
    <AdminGuard>
      <div className="flex min-h-screen bg-background">
        <AdminNav />
        <main className="flex-1 p-8 overflow-auto">
          <div className="flex justify-between items-center mb-8">
            <h1 className="text-3xl font-bold tracking-tight">Способы оплаты</h1>
            <Button onClick={openCreate}><Plus className="mr-2 w-4 h-4" /> Добавить способ</Button>
          </div>

          <div className="bg-card border rounded-xl shadow-sm overflow-hidden">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="w-12">Тип</TableHead>
                  <TableHead>Название</TableHead>
                  <TableHead>Реквизиты</TableHead>
                  <TableHead>Статус</TableHead>
                  <TableHead className="text-right">Действия</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {methods?.map(m => (
                  <TableRow key={m.id}>
                    <TableCell>
                      {m.type === 'card' && <CreditCard className="text-muted-foreground" />}
                      {m.type === 'crypto' && <Bitcoin className="text-muted-foreground" />}
                      {m.type === 'transfer' && <Banknote className="text-muted-foreground" />}
                      {m.type === 'other' && <Wallet className="text-muted-foreground" />}
                    </TableCell>
                    <TableCell className="font-medium">{m.name}</TableCell>
                    <TableCell className="text-sm text-muted-foreground max-w-[300px] truncate">{m.details}</TableCell>
                    <TableCell>
                      <Badge variant={m.isActive ? "default" : "secondary"}>{m.isActive ? "Активен" : "Отключен"}</Badge>
                    </TableCell>
                    <TableCell className="text-right">
                      <Button variant="ghost" size="icon" onClick={() => openEdit(m)}><Edit className="w-4 h-4" /></Button>
                      <Button variant="ghost" size="icon" className="text-destructive" onClick={() => { if(confirm('Удалить?')) deleteMutation.mutate({ id: m.id }) }}><Trash2 className="w-4 h-4" /></Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>

          <Sheet open={isSheetOpen} onOpenChange={setIsSheetOpen}>
            <SheetContent>
              <SheetHeader className="mb-6">
                <SheetTitle>{editingId ? "Редактировать способ" : "Новый способ оплаты"}</SheetTitle>
              </SheetHeader>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="space-y-2">
                  <Label>Название</Label>
                  <Input value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} required />
                </div>
                <div className="space-y-2">
                  <Label>Тип</Label>
                  <Select value={formData.type} onValueChange={(v: any) => setFormData({...formData, type: v})}>
                    <SelectTrigger><SelectValue /></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="card">Банковская карта</SelectItem>
                      <SelectItem value="transfer">Перевод / СБП</SelectItem>
                      <SelectItem value="crypto">Криптовалюта</SelectItem>
                      <SelectItem value="other">Другое</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label>Реквизиты</Label>
                  <Textarea value={formData.details} onChange={e => setFormData({...formData, details: e.target.value})} required placeholder="Номер карты, кошелек или телефон" />
                </div>
                <div className="space-y-2">
                  <Label>Инструкция для покупателя</Label>
                  <Textarea value={formData.instructions} onChange={e => setFormData({...formData, instructions: e.target.value})} placeholder="Необязательно" />
                </div>
                <div className="flex items-center justify-between border p-4 rounded-lg">
                  <Label>Активен</Label>
                  <Switch checked={formData.isActive} onCheckedChange={c => setFormData({...formData, isActive: c})} />
                </div>
                <Button type="submit" className="w-full">Сохранить</Button>
              </form>
            </SheetContent>
          </Sheet>

        </main>
      </div>
    </AdminGuard>
  );
}
