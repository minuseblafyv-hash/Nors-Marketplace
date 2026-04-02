import { Link, useLocation } from "wouter";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { Separator } from "@/components/ui/separator";
import { useGetCart, useUpdateCartItem, useRemoveFromCart, useClearCart, getGetCartQueryKey } from "@workspace/api-client-react";
import { useCart } from "@/context/CartContext";
import { useQueryClient } from "@tanstack/react-query";
import { useToast } from "@/hooks/use-toast";
import { ShoppingBag, Minus, Plus, Trash2, ArrowRight } from "lucide-react";

export default function Cart() {
  const { sessionId, refetchCart } = useCart();
  const [, setLocation] = useLocation();
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const { data: cartItems, isLoading } = useGetCart(
    { params: { sessionId } },
    { query: { enabled: !!sessionId } }
  );

  const updateItem = useUpdateCartItem();
  const removeItem = useRemoveFromCart();
  const clearCart = useClearCart();

  function invalidate() {
    queryClient.invalidateQueries({ queryKey: getGetCartQueryKey({ params: { sessionId } }) });
    refetchCart();
  }

  function handleQuantity(id: number, qty: number) {
    if (qty < 1) {
      handleRemove(id);
      return;
    }
    updateItem.mutate({ id, data: { quantity: qty } }, { onSuccess: invalidate });
  }

  function handleRemove(id: number) {
    removeItem.mutate({ id }, {
      onSuccess: () => {
        invalidate();
        toast({ title: "Удалено из корзины" });
      },
    });
  }

  function handleClear() {
    clearCart.mutate({ params: { sessionId } }, {
      onSuccess: () => {
        invalidate();
        toast({ title: "Корзина очищена" });
      },
    });
  }

  const total = cartItems?.reduce((sum, item) => {
    return sum + Number(item.product?.price ?? 0) * item.quantity;
  }, 0) ?? 0;

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background flex flex-col">
        <Header />
        <main className="flex-1 pt-32 container mx-auto px-4 py-10">
          <Skeleton className="h-8 w-48 mb-8" />
          <div className="space-y-4">
            {[1, 2, 3].map((i) => <Skeleton key={i} className="h-28 rounded-xl" />)}
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  if (!cartItems || cartItems.length === 0) {
    return (
      <div className="min-h-screen bg-background flex flex-col">
        <Header />
        <main className="flex-1 pt-32 flex items-center justify-center">
          <div className="text-center">
            <div className="w-32 h-32 mx-auto mb-8 relative">
              <div className="absolute inset-0 bg-primary/5 rounded-3xl" />
              <div className="absolute inset-4 bg-primary/10 rounded-2xl flex items-center justify-center">
                <ShoppingBag className="w-16 h-16 text-primary/40" />
              </div>
            </div>
            <h1 className="text-3xl font-bold mb-3">Корзина пуста</h1>
            <p className="text-muted-foreground mb-8">Добавьте товары, чтобы начать покупки</p>
            <Button
              size="lg"
              className="rounded-full"
              onClick={() => setLocation("/")}
              data-testid="btn-start-shopping"
            >
              Начать покупки
              <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Header />
      <main className="flex-1 pt-32">
        <div className="container mx-auto px-4 md:px-6 py-10">
          <div className="flex items-center justify-between mb-8">
            <h1 className="text-3xl font-bold">Корзина</h1>
            <Button
              variant="ghost"
              size="sm"
              className="text-muted-foreground hover:text-destructive"
              onClick={handleClear}
              data-testid="btn-clear-cart"
            >
              <Trash2 className="w-4 h-4 mr-2" />
              Очистить
            </Button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-4">
              {cartItems.map((item) => (
                <div
                  key={item.id}
                  className="flex gap-4 p-4 rounded-xl border border-border bg-card"
                  data-testid={`cart-item-${item.id}`}
                >
                  <div className="w-24 h-24 rounded-lg overflow-hidden bg-muted shrink-0">
                    {item.product?.imageUrl && (
                      <img
                        src={item.product.imageUrl}
                        alt={item.product.name}
                        className="w-full h-full object-cover"
                      />
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs text-muted-foreground uppercase tracking-wide mb-1">
                      {item.product?.brand}
                    </p>
                    <h3 className="font-semibold truncate">{item.product?.name}</h3>
                    <p className="text-lg font-bold mt-1">
                      {Number(item.product?.price ?? 0).toLocaleString("ru-RU")} ₽
                    </p>
                  </div>
                  <div className="flex flex-col items-end gap-3 shrink-0">
                    <button
                      onClick={() => handleRemove(item.id)}
                      className="text-muted-foreground hover:text-destructive transition-colors"
                      data-testid={`btn-remove-item-${item.id}`}
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                    <div className="flex items-center gap-2 border border-border rounded-full px-2 py-1">
                      <button
                        onClick={() => handleQuantity(item.id, item.quantity - 1)}
                        className="w-6 h-6 flex items-center justify-center hover:text-primary transition-colors"
                        data-testid={`btn-qty-minus-${item.id}`}
                      >
                        <Minus className="w-3 h-3" />
                      </button>
                      <span className="w-6 text-center text-sm font-medium">{item.quantity}</span>
                      <button
                        onClick={() => handleQuantity(item.id, item.quantity + 1)}
                        className="w-6 h-6 flex items-center justify-center hover:text-primary transition-colors"
                        data-testid={`btn-qty-plus-${item.id}`}
                      >
                        <Plus className="w-3 h-3" />
                      </button>
                    </div>
                    <p className="text-sm font-semibold">
                      {(Number(item.product?.price ?? 0) * item.quantity).toLocaleString("ru-RU")} ₽
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="lg:col-span-1">
              <div className="sticky top-28 rounded-xl border border-border bg-card p-6 space-y-4">
                <h2 className="text-lg font-semibold">Итого</h2>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Товаров</span>
                    <span>{cartItems.reduce((s, i) => s + i.quantity, 0)} шт.</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Доставка</span>
                    <span className="text-green-600">Рассчитывается</span>
                  </div>
                </div>
                <Separator />
                <div className="flex justify-between font-bold text-lg">
                  <span>Итого</span>
                  <span>{total.toLocaleString("ru-RU")} ₽</span>
                </div>
                <Button
                  className="w-full rounded-full"
                  size="lg"
                  onClick={() => setLocation("/checkout")}
                  data-testid="btn-checkout"
                >
                  Оформить заказ
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
                <Button
                  variant="outline"
                  className="w-full rounded-full"
                  onClick={() => setLocation("/")}
                  data-testid="btn-continue-shopping"
                >
                  Продолжить покупки
                </Button>
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
