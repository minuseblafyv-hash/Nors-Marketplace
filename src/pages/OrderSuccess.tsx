import { Link, useSearch } from "wouter";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { CheckCircle2, MessageSquare, ShoppingBag } from "lucide-react";

export default function OrderSuccess() {
  const searchStr = useSearch();
  const searchParams = new URLSearchParams(searchStr);
  const orderId = searchParams.get("id");

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1 flex items-center justify-center container mx-auto px-4 py-20">
        <div className="max-w-md w-full bg-card border rounded-2xl p-10 text-center shadow-lg">
          <div className="w-20 h-20 bg-green-100 dark:bg-green-900/30 rounded-full flex items-center justify-center mx-auto mb-6 text-green-600 dark:text-green-500">
            <CheckCircle2 className="w-12 h-12" />
          </div>
          
          <h1 className="text-3xl font-bold mb-4 tracking-tight">Заказ оформлен!</h1>
          
          {orderId && (
            <div className="bg-muted py-3 px-4 rounded-lg mb-6 inline-block">
              <span className="text-muted-foreground mr-2">Номер заказа:</span>
              <span className="font-mono font-bold tracking-wider">#{orderId}</span>
            </div>
          )}
          
          <p className="text-muted-foreground mb-8">
            Мы уже начали собирать ваш заказ. Инструкции по оплате и детальная информация были отправлены на ваш email.
          </p>
          
          <div className="flex flex-col gap-3">
            <Button size="lg" className="w-full" asChild>
              <Link href="/">
                <ShoppingBag className="mr-2 w-5 h-5" />
                Продолжить покупки
              </Link>
            </Button>
            <Button variant="outline" size="lg" className="w-full" asChild>
              <Link href="/support">
                <MessageSquare className="mr-2 w-5 h-5" />
                Написать в поддержку
              </Link>
            </Button>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
