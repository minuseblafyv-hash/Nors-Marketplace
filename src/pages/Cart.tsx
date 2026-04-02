import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { useCart } from "@/context/CartContext";
import { useGetCart, useUpdateCartItem, useRemoveFromCart, useClearCart, getGetCartQueryKey } from "@workspace/api-client-react";
import { useQueryClient } from "@tanstack/react-query";
import { Link, useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { ShoppingBag, Minus, Plus, Trash2, ArrowRight } from "lucide-react";
import { Separator } from "@/components/ui/separator";

export default function Cart() {
  const { sessionId } = useCart();
  const queryClient = useQueryClient();
  const [, setLocation] = useLocation();

  const { data: cartItems, isLoading } = useGetCart(
    { sessionId },
    { query: { enabled: !!sessionId, queryKey: getGetCartQueryKey({ sessionId }) } }
  );

  const updateItemMutation = useUpdateCartItem({
    mutation: {
      onSuccess: () => queryClient.invalidateQueries({ queryKey: getGetCartQueryKey({ sessionId }) })
    }
  });

  const removeItemMutation = useRemoveFromCart({
    mutation: {
      onSuccess: () => queryClient.invalidateQueries({ queryKey: getGetCartQueryKey({ sessionId }) })
    }
  });

  const clearCartMutation = useClearCart({
    mutation: {
      onSuccess: () => queryClient.invalidateQueries({ queryKey: getGetCartQueryKey({ sessionId }) })
    }
  });

  const handleUpdateQuantity = (id: number, quantity: number) => {
    if (quantity < 1) {
      removeItemMutation.mutate({ id });
    } else {
      updateItemMutation.mutate({ id, data: { quantity } });
    }
  };

  const subtotal = cartItems?.reduce((acc, item) => acc + (item.product?.price || 0) * item.quantity, 0) || 0;
  const deliveryFee = subtotal > 15000 ? 0 : 500;
  const total = subtotal > 0 ? subtotal + deliveryFee : 0;

  if (isLoading) {
    return (
      <div className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-1 container mx-auto px-4 py-12 flex items-center justify-center">
          <div className="animate-pulse flex flex-col items-center">
            <div className="w-16 h-16 bg-muted rounded-full mb-4"></div>
            <div className="w-32 h-4 bg-muted rounded"></div>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  if (!cartItems?.length) {
    return (
      <div className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-1 container mx-auto px-4 py-24 flex flex-col items-center justify-center text-center">
          <div className="w-32 h-32 bg-muted/50 rounded-full flex items-center justify-center mb-8 text-primary">
            <ShoppingBag className="w-12 h-12" />
          </div>
          <h1 className="text-3xl font-bold mb-4">Ваша корзина пуста</h1>
          <p className="text-muted-foreground mb-8 max-w-md">
            Похоже, вы еще ничего не добавили в корзину. Откройте для себя наши премиальные девайсы и коллекции одежды.
          </p>
          <Button size="lg" asChild>
            <Link href="/">Начать покупки</Link>
          </Button>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1 container mx-auto px-4 py-12">
        <div className="flex justify-between items-end mb-8 border-b pb-4">
          <h1 className="text-3xl font-bold tracking-tight">Корзина</h1>
          <Button 
            variant="ghost" 
            className="text-muted-foreground hover:text-destructive"
            onClick={() => clearCartMutation.mutate({ params: { sessionId } })}
            disabled={clearCartMutation.isPending}
          >
            Очистить корзину
          </Button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          <div className="lg:col-span-2 space-y-6">
            {cartItems.map((item) => (
              <div key={item.id} className="flex gap-6 p-4 border rounded-xl bg-card">
                <div className="w-24 h-24 sm:w-32 sm:h-32 bg-muted/50 rounded-lg flex-shrink-0 flex items-center justify-center p-2 relative overflow-hidden">
                  <img 
                    src={item.product?.imageUrl} 
                    alt={item.product?.name} 
                    className="w-full h-full object-contain"
                  />
                </div>
                <div className="flex flex-1 flex-col justify-between">
                  <div className="flex justify-between items-start gap-4">
                    <div>
                      <p className="text-xs text-muted-foreground uppercase mb-1 tracking-wider">{item.product?.brand}</p>
                      <Link href={item.product?.type === 'device' ? `/devices` : `/fashion`} className="font-semibold text-lg line-clamp-2 hover:text-primary transition-colors">
                        {item.product?.name}
                      </Link>
                    </div>
                    <div className="text-right">
                      <p className="font-bold whitespace-nowrap text-lg">{(item.product?.price || 0).toLocaleString("ru-RU")} ₽</p>
                    </div>
                  </div>
                  
                  <div className="flex justify-between items-center mt-4">
                    <div className="flex items-center gap-3 border rounded-md p-1 bg-background">
                      <Button 
                        variant="ghost" 
                        size="icon" 
                        className="h-8 w-8 rounded-sm"
                        onClick={() => handleUpdateQuantity(item.id, item.quantity - 1)}
                        disabled={updateItemMutation.isPending}
                      >
                        <Minus className="h-4 w-4" />
                      </Button>
                      <span className="w-6 text-center font-medium text-sm">{item.quantity}</span>
                      <Button 
                        variant="ghost" 
                        size="icon" 
                        className="h-8 w-8 rounded-sm"
                        onClick={() => handleUpdateQuantity(item.id, item.quantity + 1)}
                        disabled={updateItemMutation.isPending}
                      >
                        <Plus className="h-4 w-4" />
                      </Button>
                    </div>
                    
                    <Button 
                      variant="ghost" 
                      size="icon" 
                      className="text-muted-foreground hover:text-destructive hover:bg-destructive/10"
                      onClick={() => removeItemMutation.mutate({ id: item.id })}
                      disabled={removeItemMutation.isPending}
                    >
                      <Trash2 className="h-5 w-5" />
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="lg:col-span-1">
            <div className="border rounded-xl p-6 bg-card sticky top-24 shadow-sm">
              <h2 className="text-xl font-bold mb-6">Сумма заказа</h2>
              
              <div className="space-y-4 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Товары ({cartItems.length})</span>
                  <span className="font-medium">{subtotal.toLocaleString("ru-RU")} ₽</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Доставка</span>
                  <span className="font-medium">
                    {deliveryFee === 0 ? "Бесплатно" : `${deliveryFee.toLocaleString("ru-RU")} ₽`}
                  </span>
                </div>
                {deliveryFee > 0 && (
                  <p className="text-xs text-muted-foreground mt-1">
                    До бесплатной доставки: {(15000 - subtotal).toLocaleString("ru-RU")} ₽
                  </p>
                )}
              </div>
              
              <Separator className="my-6" />
              
              <div className="flex justify-between items-center mb-8">
                <span className="font-bold">Итого</span>
                <span className="text-2xl font-bold">{total.toLocaleString("ru-RU")} ₽</span>
              </div>
              
              <Button 
                className="w-full h-14 text-base font-semibold" 
                onClick={() => setLocation("/checkout")}
              >
                Перейти к оформлению
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
