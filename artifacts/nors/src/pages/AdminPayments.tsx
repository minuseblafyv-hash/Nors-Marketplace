import { useState } from "react";
import { AdminGuard } from "@/components/AdminGuard";
import { AdminNav } from "@/components/AdminNav";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter,
} from "@/components/ui/dialog";
import {
  useListPaymentMethods, useCreatePaymentMethod, useUpdatePaymentMethod, useDeletePaymentMethod,
  getListPaymentMethodsQueryKey,
} from "@workspace/api-client-react";
import { useQueryClient } from "@tanstack/react-query";
import { useToast } from "@/hooks/use-toast";
import { Plus, Pencil, Trash2, CreditCard } from "lucide-react";

type PmForm = { name: string; type: string; details: string; instructions: string; isActive: boolean };
const defaultForm: PmForm = { name: "", type: "card", details: "", instructions: "", isActive: true };

function AdminPaymentsInner() {
  const { data: methods, isLoading } = useListPaymentMethods({}, { query: {} });
  const createPm = useCreatePaymentMethod();
  const updatePm = useUpdatePaymentMethod();
  const deletePm = useDeletePaymentMethod();
  const queryClient = useQueryClient();
  const { toast } = useToast();
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editId, setEditId] = useState<number | null>(null);
  const [form, setForm] = useState<PmForm>(defaultForm);

  function invalidate() {
    queryClient.invalidateQueries({ queryKey: getListPaymentMethodsQueryKey({}) });
  }

  function openCreate() {
    setEditId(null);
    setForm(defaultForm);
    setDialogOpen(true);
  }

  function openEdit(pm: NonNullable<typeof methods>[number]) {
    setEditId(pm.id);
    setForm({ name: pm.name, type: pm.type, details: pm.details ?? "", instructions: pm.instructions ?? "", isActive: pm.isActive });
    setDialogOpen(true);
  }

  function handleSave() {
    if (editId !== null) {
      updatePm.mutate({ id: editId, data: form }, {
        onSuccess: () => { invalidate(); setDialogOpen(false); toast({ title: "Способ оплаты обновлён" }); },
      });
    } else {
      createPm.mutate({ data: form }, {
        onSuccess: () => { invalidate(); setDialogOpen(false); toast({ title: "Способ оплаты добавлен" }); },
      });
    }
  }

  function handleDelete(id: number) {
    if (!confirm("Удалить способ оплаты?")) return;
    deletePm.mutate({ id }, { onSuccess: () => { invalidate(); toast({ title: "Удалено" }); } });
  }

  function handleToggle(pm: NonNullable<typeof methods>[number]) {
    updatePm.mutate({ id: pm.id, data: { isActive: !pm.isActive } }, {
      onSuccess: () => { invalidate(); },
    });
  }

  return (
    <div className="flex h-screen bg-background overflow-hidden">
      <AdminNav />
      <div className="flex-1 overflow-y-auto">
        <div className="p-8">
          <div className="flex items-center justify-between mb-6">
            <h1 className="text-2xl font-bold">Способы оплаты</h1>
            <Button className="rounded-full" onClick={openCreate} data-testid="btn-create-payment">
              <Plus className="w-4 h-4 mr-2" />
              Добавить
            </Button>
          </div>

          {isLoading ? (
            <div className="space-y-3">{[1,2,3].map(i => <Skeleton key={i} className="h-24 rounded-xl" />)}</div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {(methods ?? []).map((pm) => (
                <div key={pm.id} className="rounded-xl border border-border p-5 bg-card">
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                        <CreditCard className="w-5 h-5 text-primary" />
                      </div>
                      <div>
                        <p className="font-semibold">{pm.name}</p>
                        <Badge variant="outline" className="text-xs mt-1 capitalize">{pm.type}</Badge>
                      </div>
                    </div>
                    <div className="flex items-center gap-1">
                      <Badge className={pm.isActive ? "bg-green-500/10 text-green-600 border-green-500/20 cursor-pointer" : "bg-muted text-muted-foreground cursor-pointer"} onClick={() => handleToggle(pm)}>
                        {pm.isActive ? "Активен" : "Отключён"}
                      </Badge>
                      <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => openEdit(pm)} data-testid={`btn-edit-pm-${pm.id}`}>
                        <Pencil className="w-3.5 h-3.5" />
                      </Button>
                      <Button variant="ghost" size="icon" className="h-8 w-8 hover:text-destructive" onClick={() => handleDelete(pm.id)} data-testid={`btn-delete-pm-${pm.id}`}>
                        <Trash2 className="w-3.5 h-3.5" />
                      </Button>
                    </div>
                  </div>
                  {pm.details && <p className="text-sm text-muted-foreground mt-3 whitespace-pre-line">{pm.details}</p>}
                  {pm.instructions && <p className="text-xs text-muted-foreground/60 mt-1 italic">{pm.instructions}</p>}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>{editId ? "Редактировать" : "Добавить способ оплаты"}</DialogTitle>
          </DialogHeader>
          <div className="space-y-3 py-2">
            <div>
              <Label>Название *</Label>
              <Input value={form.name} onChange={(e) => setForm(f => ({ ...f, name: e.target.value }))} className="mt-1" data-testid="input-pm-name" />
            </div>
            <div>
              <Label>Тип</Label>
              <select value={form.type} onChange={(e) => setForm(f => ({ ...f, type: e.target.value }))} className="mt-1 w-full rounded-md border border-input bg-background px-3 py-2 text-sm" data-testid="select-pm-type">
                <option value="card">Банковская карта</option>
                <option value="transfer">Банковский перевод</option>
                <option value="crypto">Криптовалюта</option>
                <option value="cash">Наличные</option>
              </select>
            </div>
            <div>
              <Label>Реквизиты</Label>
              <Textarea value={form.details} onChange={(e) => setForm(f => ({ ...f, details: e.target.value }))} className="mt-1" rows={3} placeholder="Номер счёта, реквизиты..." data-testid="textarea-pm-details" />
            </div>
            <div>
              <Label>Инструкции</Label>
              <Textarea value={form.instructions} onChange={(e) => setForm(f => ({ ...f, instructions: e.target.value }))} className="mt-1" rows={2} placeholder="Инструкции для покупателя..." data-testid="textarea-pm-instructions" />
            </div>
            <div className="flex items-center gap-2">
              <input type="checkbox" id="pmActive" checked={form.isActive} onChange={(e) => setForm(f => ({ ...f, isActive: e.target.checked }))} className="rounded" data-testid="checkbox-pm-active" />
              <Label htmlFor="pmActive">Активен</Label>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setDialogOpen(false)}>Отмена</Button>
            <Button onClick={handleSave} disabled={createPm.isPending || updatePm.isPending} data-testid="btn-save-pm">
              {editId ? "Сохранить" : "Добавить"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}

export default function AdminPayments() {
  return <AdminGuard><AdminPaymentsInner /></AdminGuard>;
}
