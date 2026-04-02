import { useState } from "react";
import { useLocation } from "wouter";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { useCart } from "@/context/CartContext";
import { useGetCart, useListPaymentMethods, useCreateOrder, getGetCartQueryKey } from "@workspace/api-client-react";
import { useQueryClient } from "@tanstack/react-query";
import { useToast } from "@/hooks/use-toast";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { CreditCard, Wallet, Banknote, Bitcoin, MapPin, Truck, ChevronRight, CheckCircle2 } from "lucide-react";

export default function Checkout() {
  const { sessionId } = useCart();
  const queryClient = useQueryClient();
  const [, setLocation] = useLocation();
  const { toast } = useToast();
  
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    customerName: "",
    customerEmail: "",
    customerPhone: "",
    deliveryMethod: "cdek",
    deliveryAddress: "",
    deliveryCity: "",
    deliveryPostalCode: "",
    deliveryCountry: "Россия",
    notes: "",
    paymentMethodId: 0
  });

  const { data: cartItems } = useGetCart(
    { sessionId },
    { query: { enabled: !!sessionId, queryKey: getGetCartQueryKey({ sessionId }) } }
  );

  const { data: paymentMethods } = useListPaymentMethods();

  const createOrderMutation = useCreateOrder({
    mutation: {
      onSuccess: (data) => {
        queryClient.invalidateQueries({ queryKey: getGetCartQueryKey({ sessionId }) });
        setLocation(`/order-success?id=${data.id}`);
      },
      onError: () => {
        toast({
          title: "Ошибка",
          description: "Не удалось оформить заказ. Попробуйте еще раз.",
          variant: "destructive"
        });
      }
    }
  });

  const subtotal = cartItems?.reduce((acc, item) => acc + (item.product?.price || 0) * item.quantity, 0) || 0;
  const deliveryFee = subtotal > 15000 ? 0 : 500;
  const total = subtotal > 0 ? subtotal + deliveryFee : 0;

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleNextStep = () => {
    if (step === 1) {
      if (!formData.customerName || !formData.customerPhone) {
        toast({ title: "Ошибка", description: "Заполните обязательные поля (Имя, Телефон)", variant: "destructive" });
        return;
      }
    } else if (step === 2) {
      if (!formData.deliveryAddress || !formData.deliveryCity || !formData.deliveryPostalCode) {
        toast({ title: "Ошибка", description: "Заполните адрес доставки", variant: "destructive" });
        return;
      }
    }
    setStep(s => s + 1);
  };

  const handleSubmit = () => {
    if (!formData.paymentMethodId) {
      toast({ title: "Ошибка", description: "Выберите способ оплаты", variant: "destructive" });
      return;
    }

    createOrderMutation.mutate({
      data: {
        sessionId,
        ...formData,
        totalAmount: total,
      }
    });
  };

  if (!cartItems?.length) {
    setLocation("/cart");
    return null;
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1 container mx-auto px-4 py-12">
        <h1 className="text-3xl font-bold tracking-tight mb-8">Оформление заказа</h1>

        <div className="flex items-center mb-12 max-w-3xl mx-auto">
          <div className={`flex flex-col items-center flex-1 ${step >= 1 ? 'text-primary' : 'text-muted-foreground'}`}>
            <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold mb-2 ${step >= 1 ? 'bg-primary text-primary-foreground' : 'bg-muted'}`}>
              {step > 1 ? <CheckCircle2 className="w-6 h-6" /> : 1}
            </div>
            <span className="text-sm font-medium">Контакты</span>
          </div>
          <div className={`h-1 w-full flex-1 ${step >= 2 ? 'bg-primary' : 'bg-muted'}`} />
          <div className={`flex flex-col items-center flex-1 ${step >= 2 ? 'text-primary' : 'text-muted-foreground'}`}>
            <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold mb-2 ${step >= 2 ? 'bg-primary text-primary-foreground' : 'bg-muted'}`}>
              {step > 2 ? <CheckCircle2 className="w-6 h-6" /> : 2}
            </div>
            <span className="text-sm font-medium">Доставка</span>
          </div>
          <div className={`h-1 w-full flex-1 ${step >= 3 ? 'bg-primary' : 'bg-muted'}`} />
          <div className={`flex flex-col items-center flex-1 ${step >= 3 ? 'text-primary' : 'text-muted-foreground'}`}>
            <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold mb-2 ${step >= 3 ? 'bg-primary text-primary-foreground' : 'bg-muted'}`}>
              3
            </div>
            <span className="text-sm font-medium">Оплата</span>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          <div className="lg:col-span-2">
            {step === 1 && (
              <div className="space-y-6 bg-card p-8 border rounded-xl shadow-sm">
                <h2 className="text-2xl font-semibold mb-6 flex items-center"><UserIcon className="mr-3 w-6 h-6 text-primary" /> Личные данные</h2>
                <div className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="customerName">Имя Фамилия *</Label>
                    <Input id="customerName" name="customerName" value={formData.customerName} onChange={handleInputChange} placeholder="Иван Иванов" />
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="customerPhone">Телефон *</Label>
                      <Input id="customerPhone" name="customerPhone" value={formData.customerPhone} onChange={handleInputChange} placeholder="+7 (999) 000-00-00" />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="customerEmail">Email</Label>
                      <Input id="customerEmail" name="customerEmail" type="email" value={formData.customerEmail} onChange={handleInputChange} placeholder="ivan@example.com" />
                    </div>
                  </div>
                </div>
                <div className="pt-6 flex justify-end">
                  <Button size="lg" onClick={handleNextStep}>Далее <ChevronRight className="ml-2 w-5 h-5" /></Button>
                </div>
              </div>
            )}

            {step === 2 && (
              <div className="space-y-6 bg-card p-8 border rounded-xl shadow-sm">
                <h2 className="text-2xl font-semibold mb-6 flex items-center"><Truck className="mr-3 w-6 h-6 text-primary" /> Доставка</h2>
                
                <div className="space-y-4 mb-8">
                  <Label>Способ доставки</Label>
                  <RadioGroup value={formData.deliveryMethod} onValueChange={(v) => setFormData(p => ({ ...p, deliveryMethod: v }))} className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <Label htmlFor="cdek" className={`flex flex-col items-center justify-between border rounded-lg p-4 cursor-pointer hover:border-primary ${formData.deliveryMethod === 'cdek' ? 'border-primary bg-primary/5' : ''}`}>
                      <RadioGroupItem value="cdek" id="cdek" className="sr-only" />
                      <MapPin className="w-8 h-8 mb-2 text-muted-foreground" />
                      <span className="font-semibold">CDEK</span>
                      <span className="text-xs text-muted-foreground mt-1">2-4 дня</span>
                    </Label>
                    <Label htmlFor="post" className={`flex flex-col items-center justify-between border rounded-lg p-4 cursor-pointer hover:border-primary ${formData.deliveryMethod === 'post' ? 'border-primary bg-primary/5' : ''}`}>
                      <RadioGroupItem value="post" id="post" className="sr-only" />
                      <Truck className="w-8 h-8 mb-2 text-muted-foreground" />
                      <span className="font-semibold">Почта России</span>
                      <span className="text-xs text-muted-foreground mt-1">5-10 дней</span>
                    </Label>
                    <Label htmlFor="pickup" className={`flex flex-col items-center justify-between border rounded-lg p-4 cursor-pointer hover:border-primary ${formData.deliveryMethod === 'pickup' ? 'border-primary bg-primary/5' : ''}`}>
                      <RadioGroupItem value="pickup" id="pickup" className="sr-only" />
                      <MapPin className="w-8 h-8 mb-2 text-muted-foreground" />
                      <span className="font-semibold">Самовывоз</span>
                      <span className="text-xs text-muted-foreground mt-1">г. Москва</span>
                    </Label>
                  </RadioGroup>
                </div>

                {formData.deliveryMethod !== 'pickup' && (
                  <div className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="deliveryAddress">Улица, дом, квартира *</Label>
                      <Input id="deliveryAddress" name="deliveryAddress" value={formData.deliveryAddress} onChange={handleInputChange} />
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="deliveryCity">Город *</Label>
                        <Input id="deliveryCity" name="deliveryCity" value={formData.deliveryCity} onChange={handleInputChange} />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="deliveryPostalCode">Почтовый индекс *</Label>
                        <Input id="deliveryPostalCode" name="deliveryPostalCode" value={formData.deliveryPostalCode} onChange={handleInputChange} />
                      </div>
                    </div>
                  </div>
                )}
                
                <div className="space-y-2 pt-4">
                  <Label htmlFor="notes">Комментарий к заказу</Label>
                  <Textarea id="notes" name="notes" value={formData.notes} onChange={handleInputChange} placeholder="Код домофона, подъезд и т.д." />
                </div>

                <div className="pt-6 flex justify-between">
                  <Button variant="outline" size="lg" onClick={() => setStep(1)}>Назад</Button>
                  <Button size="lg" onClick={handleNextStep}>Далее <ChevronRight className="ml-2 w-5 h-5" /></Button>
                </div>
              </div>
            )}

            {step === 3 && (
              <div className="space-y-6 bg-card p-8 border rounded-xl shadow-sm">
                <h2 className="text-2xl font-semibold mb-6 flex items-center"><CreditCard className="mr-3 w-6 h-6 text-primary" /> Способ оплаты</h2>
                
                <RadioGroup 
                  value={formData.paymentMethodId.toString()} 
                  onValueChange={(v) => setFormData(p => ({ ...p, paymentMethodId: parseInt(v) }))} 
                  className="space-y-4"
                >
                  {paymentMethods?.filter(m => m.isActive).map(method => (
                    <Label key={method.id} htmlFor={`pm-${method.id}`} className={`flex flex-col border rounded-lg p-4 cursor-pointer hover:border-primary ${formData.paymentMethodId === method.id ? 'border-primary bg-primary/5' : ''}`}>
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center">
                          <RadioGroupItem value={method.id.toString()} id={`pm-${method.id}`} className="mr-4" />
                          <span className="font-semibold text-lg">{method.name}</span>
                        </div>
                        {method.type === 'card' && <CreditCard className="w-6 h-6 text-muted-foreground" />}
                        {method.type === 'crypto' && <Bitcoin className="w-6 h-6 text-muted-foreground" />}
                        {method.type === 'transfer' && <Banknote className="w-6 h-6 text-muted-foreground" />}
                        {method.type === 'other' && <Wallet className="w-6 h-6 text-muted-foreground" />}
                      </div>
                      <p className="text-sm text-muted-foreground ml-8">{method.details}</p>
                    </Label>
                  ))}
                </RadioGroup>

                <div className="pt-8 flex justify-between">
                  <Button variant="outline" size="lg" onClick={() => setStep(2)}>Назад</Button>
                  <Button size="lg" onClick={handleSubmit} disabled={createOrderMutation.isPending} data-testid="button-confirm-order">
                    {createOrderMutation.isPending ? "Оформляем..." : "Подтвердить заказ"}
                  </Button>
                </div>
              </div>
            )}
          </div>

          <div className="lg:col-span-1">
            <div className="border rounded-xl p-6 bg-card sticky top-24 shadow-sm">
              <h3 className="font-bold text-lg mb-4">Ваш заказ</h3>
              <div className="space-y-4 mb-6 max-h-[300px] overflow-y-auto pr-2">
                {cartItems.map(item => (
                  <div key={item.id} className="flex gap-3 text-sm">
                    <div className="w-12 h-12 bg-muted rounded flex-shrink-0 flex items-center justify-center p-1">
                      <img src={item.product?.imageUrl} alt="" className="w-full h-full object-contain" />
                    </div>
                    <div className="flex-1">
                      <p className="line-clamp-2 font-medium">{item.product?.name}</p>
                      <p className="text-muted-foreground">{item.quantity} шт x {(item.product?.price || 0).toLocaleString("ru-RU")} ₽</p>
                    </div>
                  </div>
                ))}
              </div>
              <div className="border-t pt-4 space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Товары</span>
                  <span className="font-medium">{subtotal.toLocaleString("ru-RU")} ₽</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Доставка</span>
                  <span className="font-medium">{deliveryFee === 0 ? "Бесплатно" : `${deliveryFee.toLocaleString("ru-RU")} ₽`}</span>
                </div>
              </div>
              <div className="border-t mt-4 pt-4 flex justify-between items-center">
                <span className="font-bold text-lg">Итого</span>
                <span className="text-2xl font-bold text-primary">{total.toLocaleString("ru-RU")} ₽</span>
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}

function UserIcon(props: any) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" />
      <circle cx="12" cy="7" r="4" />
    </svg>
  )
}
