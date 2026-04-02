import { useState } from "react";
import { AdminGuard } from "@/components/AdminGuard";
import { AdminNav } from "@/components/AdminNav";
import { useListProducts, useCreateProduct, useUpdateProduct, useDeleteProduct, getListProductsQueryKey } from "@workspace/api-client-react";
import { useQueryClient } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { Edit, Trash2, Plus, ExternalLink } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from "@/components/ui/alert-dialog";
import { Badge } from "@/components/ui/badge";

export default function AdminProducts() {
  const queryClient = useQueryClient();
  const { toast } = useToast();
  const [isSheetOpen, setIsSheetOpen] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);

  const { data: products } = useListProducts({}, { query: { queryKey: getListProductsQueryKey() } });

  const [formData, setFormData] = useState({
    name: "",
    brand: "",
    category: "mice",
    type: "device" as "device" | "fashion",
    price: 0,
    originalPrice: 0,
    imageUrl: "",
    description: "",
    inStock: true,
    stockCount: 10,
    isUserAd: false,
    sellerName: "",
    condition: ""
  });

  const createMutation = useCreateProduct({
    mutation: {
      onSuccess: () => {
        queryClient.invalidateQueries({ queryKey: getListProductsQueryKey() });
        setIsSheetOpen(false);
        toast({ title: "Успех", description: "Товар добавлен" });
      }
    }
  });

  const updateMutation = useUpdateProduct({
    mutation: {
      onSuccess: () => {
        queryClient.invalidateQueries({ queryKey: getListProductsQueryKey() });
        setIsSheetOpen(false);
        toast({ title: "Успех", description: "Товар обновлен" });
      }
    }
  });

  const deleteMutation = useDeleteProduct({
    mutation: {
      onSuccess: () => {
        queryClient.invalidateQueries({ queryKey: getListProductsQueryKey() });
        toast({ title: "Успех", description: "Товар удален" });
      }
    }
  });

  const openCreate = () => {
    setEditingId(null);
    setFormData({
      name: "", brand: "", category: "mice", type: "device", price: 0, originalPrice: 0, 
      imageUrl: "", description: "", inStock: true, stockCount: 10, isUserAd: false, sellerName: "", condition: ""
    });
    setIsSheetOpen(true);
  };

  const openEdit = (product: any) => {
    setEditingId(product.id);
    setFormData({
      name: product.name, brand: product.brand, category: product.category, type: product.type as any,
      price: product.price, originalPrice: product.originalPrice || 0, imageUrl: product.imageUrl,
      description: product.description || "", inStock: product.inStock, stockCount: product.stockCount || 0,
      isUserAd: product.isUserAd || false, sellerName: product.sellerName || "", condition: product.condition || ""
    });
    setIsSheetOpen(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const dataToSubmit = { ...formData };
    if (!dataToSubmit.originalPrice) delete (dataToSubmit as any).originalPrice;
    
    if (editingId) {
      updateMutation.mutate({ id: editingId, data: dataToSubmit });
    } else {
      createMutation.mutate({ data: dataToSubmit });
    }
  };

  return (
    <AdminGuard>
      <div className="flex min-h-screen bg-background">
        <AdminNav />
        <main className="flex-1 p-8 overflow-auto">
          <div className="flex justify-between items-center mb-8">
            <h1 className="text-3xl font-bold tracking-tight">Управление товарами</h1>
            <Button onClick={openCreate} data-testid="button-add-product"><Plus className="mr-2 w-4 h-4" /> Добавить товар</Button>
          </div>

          <div className="bg-card border rounded-xl shadow-sm overflow-hidden">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="w-16">ID</TableHead>
                  <TableHead className="w-16">Фото</TableHead>
                  <TableHead>Название</TableHead>
                  <TableHead>Бренд / Категория</TableHead>
                  <TableHead>Цена</TableHead>
                  <TableHead>Статус</TableHead>
                  <TableHead className="text-right">Действия</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {products?.map(p => (
                  <TableRow key={p.id}>
                    <TableCell className="font-mono text-muted-foreground">{p.id}</TableCell>
                    <TableCell>
                      <div className="w-10 h-10 rounded overflow-hidden bg-muted border">
                        <img src={p.imageUrl} alt="" className="w-full h-full object-cover" />
                      </div>
                    </TableCell>
                    <TableCell className="font-medium">
                      {p.name}
                      {p.isUserAd && <Badge variant="secondary" className="ml-2 text-[10px]">Б/У</Badge>}
                    </TableCell>
                    <TableCell>
                      <div className="text-sm">{p.brand}</div>
                      <div className="text-xs text-muted-foreground">{p.type} / {p.category}</div>
                    </TableCell>
                    <TableCell className="font-medium">{p.price.toLocaleString("ru-RU")} ₽</TableCell>
                    <TableCell>
                      <Badge variant={p.inStock ? "default" : "destructive"}>
                        {p.inStock ? "В наличии" : "Нет в наличии"}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-right">
                      <div className="flex justify-end gap-2">
                        <Button variant="ghost" size="icon" onClick={() => openEdit(p)} data-testid={`button-edit-product-${p.id}`}>
                          <Edit className="w-4 h-4" />
                        </Button>
                        <AlertDialog>
                          <AlertDialogTrigger asChild>
                            <Button variant="ghost" size="icon" className="text-destructive hover:bg-destructive/10" data-testid={`button-delete-product-${p.id}`}>
                              <Trash2 className="w-4 h-4" />
                            </Button>
                          </AlertDialogTrigger>
                          <AlertDialogContent>
                            <AlertDialogHeader>
                              <AlertDialogTitle>Удалить товар?</AlertDialogTitle>
                              <AlertDialogDescription>Это действие нельзя отменить.</AlertDialogDescription>
                            </AlertDialogHeader>
                            <AlertDialogFooter>
                              <AlertDialogCancel>Отмена</AlertDialogCancel>
                              <AlertDialogAction onClick={() => deleteMutation.mutate({ id: p.id })} className="bg-destructive hover:bg-destructive/90">Удалить</AlertDialogAction>
                            </AlertDialogFooter>
                          </AlertDialogContent>
                        </AlertDialog>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>

          <Sheet open={isSheetOpen} onOpenChange={setIsSheetOpen}>
            <SheetContent className="sm:max-w-xl overflow-y-auto">
              <SheetHeader className="mb-6">
                <SheetTitle>{editingId ? "Редактировать товар" : "Новый товар"}</SheetTitle>
              </SheetHeader>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2 col-span-2">
                    <Label>Название</Label>
                    <Input value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} required />
                  </div>
                  <div className="space-y-2">
                    <Label>Бренд</Label>
                    <Input value={formData.brand} onChange={e => setFormData({...formData, brand: e.target.value})} required />
                  </div>
                  <div className="space-y-2">
                    <Label>Тип</Label>
                    <Select value={formData.type} onValueChange={(v: any) => setFormData({...formData, type: v})}>
                      <SelectTrigger><SelectValue /></SelectTrigger>
                      <SelectContent>
                        <SelectItem value="device">Device</SelectItem>
                        <SelectItem value="fashion">Fashion</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label>Категория</Label>
                    <Select value={formData.category} onValueChange={(v: any) => setFormData({...formData, category: v})}>
                      <SelectTrigger><SelectValue /></SelectTrigger>
                      <SelectContent>
                        <SelectItem value="mice">Мыши</SelectItem>
                        <SelectItem value="keyboards">Клавиатуры</SelectItem>
                        <SelectItem value="audio">Аудио</SelectItem>
                        <SelectItem value="fashion">Одежда</SelectItem>
                        <SelectItem value="other">Другое</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label>URL картинки</Label>
                    <Input value={formData.imageUrl} onChange={e => setFormData({...formData, imageUrl: e.target.value})} required />
                  </div>
                  <div className="space-y-2">
                    <Label>Цена (₽)</Label>
                    <Input type="number" value={formData.price || ''} onChange={e => setFormData({...formData, price: Number(e.target.value)})} required />
                  </div>
                  <div className="space-y-2">
                    <Label>Старая цена (₽)</Label>
                    <Input type="number" value={formData.originalPrice || ''} onChange={e => setFormData({...formData, originalPrice: Number(e.target.value)})} />
                  </div>
                  <div className="space-y-2 col-span-2">
                    <Label>Описание</Label>
                    <Textarea value={formData.description} onChange={e => setFormData({...formData, description: e.target.value})} />
                  </div>
                  
                  <div className="space-y-4 col-span-2 border p-4 rounded-lg bg-muted/30">
                    <div className="flex items-center justify-between">
                      <Label>Объявление пользователя (Б/У)</Label>
                      <Switch checked={formData.isUserAd} onCheckedChange={c => setFormData({...formData, isUserAd: c})} />
                    </div>
                    {formData.isUserAd && (
                      <>
                        <div className="space-y-2">
                          <Label>Имя продавца</Label>
                          <Input value={formData.sellerName} onChange={e => setFormData({...formData, sellerName: e.target.value})} />
                        </div>
                        <div className="space-y-2">
                          <Label>Состояние</Label>
                          <Input value={formData.condition} onChange={e => setFormData({...formData, condition: e.target.value})} placeholder="Например: Идеальное, есть царапины" />
                        </div>
                      </>
                    )}
                  </div>

                  <div className="flex items-center justify-between col-span-2 border p-4 rounded-lg">
                    <Label>В наличии</Label>
                    <Switch checked={formData.inStock} onCheckedChange={c => setFormData({...formData, inStock: c})} />
                  </div>
                </div>
                <Button type="submit" className="w-full" disabled={createMutation.isPending || updateMutation.isPending}>
                  Сохранить
                </Button>
              </form>
            </SheetContent>
          </Sheet>

        </main>
      </div>
    </AdminGuard>
  );
}
