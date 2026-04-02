import { useState } from "react";
import { AdminGuard } from "@/components/AdminGuard";
import { AdminNav } from "@/components/AdminNav";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter,
} from "@/components/ui/dialog";
import {
  useListProducts, useCreateProduct, useUpdateProduct, useDeleteProduct,
  getListProductsQueryKey,
} from "@workspace/api-client-react";
import { useQueryClient } from "@tanstack/react-query";
import { useToast } from "@/hooks/use-toast";
import { Plus, Pencil, Trash2, Search } from "lucide-react";

type ProductForm = {
  name: string; brand: string; price: string; imageUrl: string;
  category: string; type: string; description: string; inStock: boolean;
};

const defaultForm: ProductForm = {
  name: "", brand: "", price: "", imageUrl: "", category: "", type: "device", description: "", inStock: true,
};

function AdminProductsInner() {
  const { data: products, isLoading } = useListProducts({ params: {} });
  const createProduct = useCreateProduct();
  const updateProduct = useUpdateProduct();
  const deleteProduct = useDeleteProduct();
  const queryClient = useQueryClient();
  const { toast } = useToast();
  const [search, setSearch] = useState("");
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editId, setEditId] = useState<number | null>(null);
  const [form, setForm] = useState<ProductForm>(defaultForm);

  function invalidate() {
    queryClient.invalidateQueries({ queryKey: getListProductsQueryKey({ params: {} }) });
  }

  function openCreate() {
    setEditId(null);
    setForm(defaultForm);
    setDialogOpen(true);
  }

  function openEdit(p: NonNullable<typeof products>[number]) {
    setEditId(p.id);
    setForm({
      name: p.name, brand: p.brand, price: String(p.price), imageUrl: p.imageUrl,
      category: p.category ?? "", type: p.type, description: p.description ?? "",
      inStock: p.inStock,
    });
    setDialogOpen(true);
  }

  function handleSave() {
    const data = { ...form, price: Number(form.price), inStock: form.inStock };
    if (editId !== null) {
      updateProduct.mutate({ id: editId, data }, {
        onSuccess: () => { invalidate(); setDialogOpen(false); toast({ title: "Товар обновлён" }); },
        onError: () => toast({ title: "Ошибка", variant: "destructive" }),
      });
    } else {
      createProduct.mutate({ data }, {
        onSuccess: () => { invalidate(); setDialogOpen(false); toast({ title: "Товар добавлен" }); },
        onError: () => toast({ title: "Ошибка", variant: "destructive" }),
      });
    }
  }

  function handleDelete(id: number) {
    if (!confirm("Удалить товар?")) return;
    deleteProduct.mutate({ id }, {
      onSuccess: () => { invalidate(); toast({ title: "Товар удалён" }); },
    });
  }

  const filtered = (products ?? []).filter(
    (p) => p.name.toLowerCase().includes(search.toLowerCase()) ||
           p.brand.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="flex h-screen bg-background overflow-hidden">
      <AdminNav />
      <div className="flex-1 overflow-y-auto">
        <div className="p-8">
          <div className="flex items-center justify-between mb-6">
            <h1 className="text-2xl font-bold">Товары</h1>
            <Button className="rounded-full" onClick={openCreate} data-testid="btn-create-product">
              <Plus className="w-4 h-4 mr-2" />
              Добавить
            </Button>
          </div>

          <div className="relative mb-6">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              placeholder="Поиск товаров..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-9 rounded-full max-w-sm"
              data-testid="input-search-products"
            />
          </div>

          {isLoading ? (
            <div className="space-y-3">
              {[1,2,3,4].map(i => <Skeleton key={i} className="h-16 rounded-xl" />)}
            </div>
          ) : (
            <div className="rounded-xl border border-border overflow-hidden">
              <table className="w-full">
                <thead className="bg-muted/50">
                  <tr className="text-xs uppercase text-muted-foreground">
                    <th className="text-left p-4">Товар</th>
                    <th className="text-left p-4">Тип</th>
                    <th className="text-left p-4">Цена</th>
                    <th className="text-left p-4">Статус</th>
                    <th className="text-right p-4">Действия</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {filtered.map((p) => (
                    <tr key={p.id} className="hover:bg-muted/30 transition-colors">
                      <td className="p-4">
                        <div className="flex items-center gap-3">
                          <img src={p.imageUrl} alt={p.name} className="w-10 h-10 rounded-lg object-cover bg-muted" />
                          <div>
                            <p className="font-medium text-sm">{p.name}</p>
                            <p className="text-xs text-muted-foreground">{p.brand}</p>
                          </div>
                        </div>
                      </td>
                      <td className="p-4">
                        <Badge variant="outline" className="capitalize">{p.type}</Badge>
                      </td>
                      <td className="p-4 font-medium">{Number(p.price).toLocaleString("ru-RU")} ₽</td>
                      <td className="p-4">
                        <Badge className={p.inStock ? "bg-green-500/10 text-green-600 border-green-500/20" : "bg-red-500/10 text-red-600 border-red-500/20"}>
                          {p.inStock ? "В наличии" : "Нет"}
                        </Badge>
                      </td>
                      <td className="p-4">
                        <div className="flex items-center justify-end gap-2">
                          <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => openEdit(p)} data-testid={`btn-edit-${p.id}`}>
                            <Pencil className="w-4 h-4" />
                          </Button>
                          <Button variant="ghost" size="icon" className="h-8 w-8 hover:text-destructive" onClick={() => handleDelete(p.id)} data-testid={`btn-delete-${p.id}`}>
                            <Trash2 className="w-4 h-4" />
                          </Button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>

      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent className="max-w-lg">
          <DialogHeader>
            <DialogTitle>{editId ? "Редактировать товар" : "Добавить товар"}</DialogTitle>
          </DialogHeader>
          <div className="space-y-3 py-2">
            <div className="grid grid-cols-2 gap-3">
              <div>
                <Label>Название *</Label>
                <Input value={form.name} onChange={(e) => setForm(f => ({ ...f, name: e.target.value }))} className="mt-1" data-testid="input-product-name" />
              </div>
              <div>
                <Label>Бренд *</Label>
                <Input value={form.brand} onChange={(e) => setForm(f => ({ ...f, brand: e.target.value }))} className="mt-1" data-testid="input-product-brand" />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <Label>Цена (₽) *</Label>
                <Input type="number" value={form.price} onChange={(e) => setForm(f => ({ ...f, price: e.target.value }))} className="mt-1" data-testid="input-product-price" />
              </div>
              <div>
                <Label>Тип</Label>
                <select
                  value={form.type}
                  onChange={(e) => setForm(f => ({ ...f, type: e.target.value }))}
                  className="mt-1 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
                  data-testid="select-product-type"
                >
                  <option value="device">Девайс</option>
                  <option value="fashion">Мода</option>
                  <option value="user_ad">Объявление</option>
                </select>
              </div>
            </div>
            <div>
              <Label>URL изображения</Label>
              <Input value={form.imageUrl} onChange={(e) => setForm(f => ({ ...f, imageUrl: e.target.value }))} className="mt-1" data-testid="input-product-image" />
            </div>
            <div>
              <Label>Категория</Label>
              <Input value={form.category} onChange={(e) => setForm(f => ({ ...f, category: e.target.value }))} placeholder="mice, keyboards, audio..." className="mt-1" />
            </div>
            <div className="flex items-center gap-2">
              <input type="checkbox" id="inStock" checked={form.inStock} onChange={(e) => setForm(f => ({ ...f, inStock: e.target.checked }))} className="rounded" data-testid="checkbox-in-stock" />
              <Label htmlFor="inStock">В наличии</Label>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setDialogOpen(false)}>Отмена</Button>
            <Button onClick={handleSave} disabled={createProduct.isPending || updateProduct.isPending} data-testid="btn-save-product">
              {editId ? "Сохранить" : "Добавить"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}

export default function AdminProducts() {
  return <AdminGuard><AdminProductsInner /></AdminGuard>;
}
