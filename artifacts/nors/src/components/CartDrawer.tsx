import { ShoppingCart, ArrowRight } from "lucide-react";
import { Sheet, SheetContent, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";

interface CartDrawerProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function CartDrawer({ open, onOpenChange }: CartDrawerProps) {
  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent className="w-full sm:max-w-md flex flex-col border-l-border/50 bg-background/95 backdrop-blur-xl">
        <SheetHeader>
          <SheetTitle className="text-xl font-semibold">Корзина</SheetTitle>
        </SheetHeader>

        <div className="flex-1 flex flex-col items-center justify-center gap-6 py-12 text-center">
          <div className="relative w-40 h-40">
            {/* Stylized 3D-like shopping bag */}
            <div className="absolute inset-0 bg-gradient-to-tr from-primary/20 to-primary/5 rounded-2xl -rotate-6 transform-gpu transition-transform hover:rotate-0 duration-500" />
            <div className="absolute inset-0 bg-gradient-to-bl from-card to-muted border border-border shadow-xl rounded-2xl rotate-3 transform-gpu flex items-center justify-center transition-transform hover:rotate-0 duration-500">
              <ShoppingCart className="w-16 h-16 text-muted-foreground/50" strokeWidth={1.5} />
            </div>
            {/* Bag handles */}
            <div className="absolute -top-6 left-1/2 -translate-x-1/2 w-16 h-10 border-4 border-border rounded-t-full border-b-0 z-[-1]" />
          </div>
          
          <div className="space-y-2">
            <h3 className="text-2xl font-bold tracking-tight">Корзина пуста</h3>
            <p className="text-muted-foreground text-sm max-w-[250px] mx-auto">
              Добавьте товары, чтобы начать оформление заказа. Лучшие девайсы ждут вас.
            </p>
          </div>

          <Button 
            className="rounded-full px-8 mt-4 group" 
            onClick={() => onOpenChange(false)}
            data-testid="btn-start-shopping"
          >
            Начать покупки
            <ArrowRight className="ml-2 w-4 h-4 transition-transform group-hover:translate-x-1" />
          </Button>
        </div>
      </SheetContent>
    </Sheet>
  );
}
