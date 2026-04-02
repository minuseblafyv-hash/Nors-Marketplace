import { useLocation } from "wouter";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { CheckCircle2, MessageCircle, ShoppingBag } from "lucide-react";
import { motion } from "framer-motion";

export default function OrderSuccess() {
  const [, setLocation] = useLocation();
  const orderId = localStorage.getItem("nors_last_order_id");

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Header />
      <main className="flex-1 pt-32 flex items-center justify-center">
        <div className="text-center max-w-lg px-4">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: "spring", stiffness: 200, damping: 15 }}
            className="w-24 h-24 mx-auto mb-8 bg-green-500/10 rounded-full flex items-center justify-center"
          >
            <CheckCircle2 className="w-12 h-12 text-green-500" />
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-4xl font-bold mb-4"
          >
            Заказ оформлен!
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="text-muted-foreground mb-2"
          >
            Ваш заказ успешно принят. Мы свяжемся с вами в ближайшее время.
          </motion.p>
          {orderId && (
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
              className="text-sm text-muted-foreground mb-8"
            >
              Номер заказа: <span className="font-mono font-semibold text-foreground">#{orderId}</span>
            </motion.p>
          )}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="flex gap-4 justify-center flex-wrap"
          >
            <Button
              className="rounded-full"
              onClick={() => setLocation("/support")}
              data-testid="btn-goto-support"
            >
              <MessageCircle className="w-4 h-4 mr-2" />
              Написать в поддержку
            </Button>
            <Button
              variant="outline"
              className="rounded-full"
              onClick={() => setLocation("/")}
              data-testid="btn-continue-shopping"
            >
              <ShoppingBag className="w-4 h-4 mr-2" />
              Продолжить покупки
            </Button>
          </motion.div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
