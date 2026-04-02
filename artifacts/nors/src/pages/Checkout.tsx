import { useState } from "react";
import { useLocation } from "wouter";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Separator } from "@/components/ui/separator";
import { Badge } from "@/components/ui/badge";
import { useGetCart, useCreateOrder, useClearCart, useListPaymentMethods, getGetCartQueryKey } from "@workspace/api-client-react";
import { useCart } from "@/context/CartContext";
import { useQueryClient } from "@tanstack/react-query";
import { useToast } from "@/hooks/use-toast";
import { ChevronRight, CreditCard, Banknote, Bitcoin } from "lucide-react";
import { cn } from "@/lib/utils";

const STEPS = ["Контакты", "Доставка", "Оплата"];
const DELIVERY_METHODS = [
  { value: "cdek", label: "CDEK" },
  { value: "post", label: "Почта России" },
  { value: "pickup", label: "Самовывоз" },
];

function PaymentIcon({ type }: { type: string }) {
  if (type === "card") return <CreditCard className="w-5 h-5" />;
  if (type === "transfer") return <Banknote className="w-5 h-5" />;
  if (type === "crypto") return <Bitcoin className="w-5 h-5" />;
  return <CreditCard className="w-5 h-5" />;
}

export default function Checkout() {
  const { sessionId, refetchCart } = useCart();
  const [, setLocation] = useLocation();
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const [step, setStep] = useState(0);

  const [form, setForm] = useState({
    customerName: "",
    customerEmail: "",
    customerPhone: "",
    deliveryMethod: "cdek",
    deliveryAddress: "",
    deliveryCity: "",
    deliveryPostalCode: "",
    deliveryCountry: "Россия",
    notes: "",
    paymentMethodId: 0,
  });

  const { data: cartItems } = useGetCart({ params: { sessionId } }, { query: { enabled: !!sessionId } });
  const { data: paymentMethods } = useListPaymentMethods();
  const createOrder = useCreateOrder();
  const clearCart = useClearCart();

  const total = cartItems?.reduce((sum, item) => sum + Number(item.product?.price ?? 0) * item.quantity, 0) ?? 0;

  function setField(key: string, value: string | number) {
    setForm((f) => ({ ...f, [key]: value }));
  }

  function nextStep() {
    if (step === 0 && !form.customerName) {
      toast({ title: "Укажите имя", variant: "destructive" });
      return;
    }
    if (step === 1 && (!form.deliveryAddress || !form.deliveryCity || !form.deliveryPostalCode)) {
      toast({ title: "Заполните адрес доставки", variant: "destructive" });
      return;
    }
    setStep((s) => Math.min(s + 1, 2));
  }

  function handleSubmit() {
    if (!form.paymentMethodId) {
      toast({ title: "Выберите способ оплаты", variant: "destructive" });
      return;
    }
    const items = JSON.stringify(
      cartItems?.map((ci) => ({ id: ci.productId, name: ci.product?.name, qty: ci.quantity, price: ci.product?.price })) ?? []
    );
    createOrder.mutate(
      {
        data: {
          sessionId,
          customerName: form.customerName,
          customerEmail: form.customerEmail,
          customerPhone: form.customerPhone,
          deliveryAddress: form.deliveryAddress,
          deliveryCity: form.deliveryCity,
          deliveryPostalCode: form.deliveryPostalCode,
          deliveryCountry: form.deliveryCountry,
          deliveryMethod: form.deliveryMethod,
          paymentMethodId: form.paymentMethodId,
          items,
          totalAmount: total,
          notes: form.notes,
        },
      },
      {
        onSuccess: (order) => {
          clearCart.mutate({ params: { sessionId } }, {
            onSuccess: () => {
              queryClient.invalidateQueries({ queryKey: getGetCartQueryKey({ params: { sessionId } }) });
              refetchCart();
              localStorage.setItem("nors_last_order_id", String(order.id));
              setLocation("/order-success");
            },
          });
        },
        onError: () => {
          toast({ title: "Ошибка оформления", description: "Попробуйте снова", variant: "destructive" });
        },
      }
    );
  }

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Header />
      <main className="flex-1 pt-32">
        <div className="container mx-auto px-4 md:px-6 py-10 max-w-4xl">
          <h1 className="text-3xl font-bold mb-8">Оформление заказа</h1>

          <div className="flex gap-2 mb-10">
            {STEPS.map((s, i) => (
              <div key={s} className="flex items-center gap-2">
                <button
                  onClick={() => i < step && setStep(i)}
                  className={cn(
                    "flex items-center gap-2 text-sm font-medium px-4 py-2 rounded-full transition-colors",
                    i === step ? "bg-primary text-primary-foreground" :
                    i < step ? "bg-primary/10 text-primary cursor-pointer" :
                    "bg-muted text-muted-foreground cursor-default"
                  )}
                  data-testid={`btn-step-${i}`}
                >
                  <span className="w-5 h-5 rounded-full bg-current/20 flex items-center justify-center text-xs">
                    {i + 1}
                  </span>
                  {s}
                </button>
                {i < STEPS.length - 1 && <ChevronRight className="w-4 h-4 text-muted-foreground" />}
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2">
              {step === 0 && (
                <div className="space-y-4">
                  <h2 className="text-xl font-semibold mb-4">Контактные данные</h2>
                  <div>
                    <Label htmlFor="customerName">Имя и фамилия *</Label>
                    <Input id="customerName" value={form.customerName} onChange={(e) => setField("customerName", e.target.value)} placeholder="Иван Иванов" className="mt-1" data-testid="input-name" />
                  </div>
                  <div>
                    <Label htmlFor="customerEmail">Email</Label>
                    <Input id="customerEmail" type="email" value={form.customerEmail} onChange={(e) => setField("customerEmail", e.target.value)} placeholder="email@example.com" className="mt-1" data-testid="input-email" />
                  </div>
                  <div>
                    <Label htmlFor="customerPhone">Телефон</Label>
                    <Input id="customerPhone" value={form.customerPhone} onChange={(e) => setField("customerPhone", e.target.value)} placeholder="+7 999 123 45 67" className="mt-1" data-testid="input-phone" />
                  </div>
                  <Button className="w-full rounded-full mt-4" onClick={nextStep} data-testid="btn-next-step-0">
                    Далее — Доставка
                    <ChevronRight className="w-4 h-4 ml-2" />
                  </Button>
                </div>
              )}

              {step === 1 && (
                <div className="space-y-4">
                  <h2 className="text-xl font-semibold mb-4">Доставка</h2>
                  <div>
                    <Label>Способ доставки</Label>
                    <div className="flex gap-3 mt-2">
                      {DELIVERY_METHODS.map((dm) => (
                        <button
                          key={dm.value}
                          onClick={() => setField("deliveryMethod", dm.value)}
                          className={cn(
                            "px-4 py-2 rounded-full border text-sm font-medium transition-colors",
                            form.deliveryMethod === dm.value
                              ? "border-primary bg-primary/10 text-primary"
                              : "border-border text-muted-foreground hover:border-primary/50"
                          )}
                          data-testid={`btn-delivery-${dm.value}`}
                        >
                          {dm.label}
                        </button>
                      ))}
                    </div>
                  </div>
                  <div>
                    <Label htmlFor="deliveryAddress">Адрес (улица, дом, квартира) *</Label>
                    <Input id="deliveryAddress" value={form.deliveryAddress} onChange={(e) => setField("deliveryAddress", e.target.value)} placeholder="ул. Ленина, д. 1, кв. 5" className="mt-1" data-testid="input-address" />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="deliveryCity">Город *</Label>
                      <Input id="deliveryCity" value={form.deliveryCity} onChange={(e) => setField("deliveryCity", e.target.value)} placeholder="Москва" className="mt-1" data-testid="input-city" />
                    </div>
                    <div>
                      <Label htmlFor="deliveryPostalCode">Почтовый индекс *</Label>
                      <Input id="deliveryPostalCode" value={form.deliveryPostalCode} onChange={(e) => setField("deliveryPostalCode", e.target.value)} placeholder="123456" className="mt-1" data-testid="input-postal-code" />
                    </div>
                  </div>
                  <div>
                    <Label htmlFor="deliveryCountry">Страна</Label>
                    <Input id="deliveryCountry" value={form.deliveryCountry} onChange={(e) => setField("deliveryCountry", e.target.value)} placeholder="Россия" className="mt-1" data-testid="input-country" />
                  </div>
                  <div>
                    <Label htmlFor="notes">Комментарий к заказу</Label>
                    <Textarea id="notes" value={form.notes} onChange={(e) => setField("notes", e.target.value)} placeholder="Дополнительные пожелания..." className="mt-1" data-testid="input-notes" />
                  </div>
                  <Button className="w-full rounded-full mt-4" onClick={nextStep} data-testid="btn-next-step-1">
                    Далее — Оплата
                    <ChevronRight className="w-4 h-4 ml-2" />
                  </Button>
                </div>
              )}

              {step === 2 && (
                <div className="space-y-4">
                  <h2 className="text-xl font-semibold mb-4">Способ оплаты</h2>
                  {paymentMethods?.filter(pm => pm.isActive).map((pm) => (
                    <button
                      key={pm.id}
                      onClick={() => setField("paymentMethodId", pm.id)}
                      className={cn(
                        "w-full text-left p-4 rounded-xl border-2 transition-all",
                        form.paymentMethodId === pm.id
                          ? "border-primary bg-primary/5"
                          : "border-border hover:border-primary/40"
                      )}
                      data-testid={`btn-payment-${pm.id}`}
                    >
                      <div className="flex items-start gap-3">
                        <div className="mt-0.5 text-primary">
                          <PaymentIcon type={pm.type} />
                        </div>
                        <div className="flex-1">
                          <p className="font-semibold">{pm.name}</p>
                          <p className="text-sm text-muted-foreground mt-1 whitespace-pre-line">{pm.details}</p>
                          {pm.instructions && (
                            <p className="text-xs text-muted-foreground/70 mt-1 italic">{pm.instructions}</p>
                          )}
                        </div>
                        <div className={cn(
                          "w-4 h-4 rounded-full border-2 mt-1 transition-all",
                          form.paymentMethodId === pm.id ? "border-primary bg-primary" : "border-muted-foreground"
                        )} />
                      </div>
                    </button>
                  ))}

                  <Button
                    className="w-full rounded-full mt-4"
                    size="lg"
                    onClick={handleSubmit}
                    disabled={createOrder.isPending}
                    data-testid="btn-confirm-order"
                  >
                    {createOrder.isPending ? "Оформляем..." : "Подтвердить заказ"}
                  </Button>
                </div>
              )}
            </div>

            <div className="lg:col-span-1">
              <div className="sticky top-28 rounded-xl border border-border bg-card p-5 space-y-3">
                <h3 className="font-semibold">Ваш заказ</h3>
                <div className="space-y-2 text-sm max-h-60 overflow-y-auto">
                  {cartItems?.map((item) => (
                    <div key={item.id} className="flex justify-between gap-2">
                      <span className="text-muted-foreground line-clamp-1">{item.product?.name} x{item.quantity}</span>
                      <span className="shrink-0">{(Number(item.product?.price ?? 0) * item.quantity).toLocaleString("ru-RU")} ₽</span>
                    </div>
                  ))}
                </div>
                <Separator />
                <div className="flex justify-between font-bold">
                  <span>Итого</span>
                  <span>{total.toLocaleString("ru-RU")} ₽</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
