import { useState } from "react";
import { Package, Search, Clock } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";

export function OrderTracking() {
  const [carrier, setCarrier] = useState<"cdek" | "post">("cdek");
  const [trackingNumber, setTrackingNumber] = useState("");

  return (
    <Card className="w-full max-w-sm border-border/50 bg-background/50 backdrop-blur-sm shadow-xl overflow-hidden hover-elevate">
      <CardHeader className="pb-4 border-b border-border/10 bg-muted/20">
        <CardTitle className="text-lg flex items-center gap-2">
          <Package className="w-5 h-5 text-primary" />
          Статус заказа
        </CardTitle>
      </CardHeader>
      <CardContent className="pt-6 space-y-6">
        <div className="space-y-3">
          <div className="flex gap-2">
            <Button
              variant={carrier === "cdek" ? "default" : "outline"}
              className={`flex-1 ${
                carrier === "cdek" 
                  ? "bg-[#00a859] hover:bg-[#008f4c] text-white" 
                  : "text-muted-foreground hover:text-foreground"
              }`}
              onClick={() => setCarrier("cdek")}
              data-testid="btn-carrier-cdek"
            >
              <span className="w-5 h-5 mr-2 bg-[#00a859] rounded-sm flex items-center justify-center text-[8px] text-white font-black leading-none">CD</span>
              CDEK
            </Button>
            <Button
              variant={carrier === "post" ? "default" : "outline"}
              className={`flex-1 ${
                carrier === "post" 
                  ? "bg-[#0055A6] hover:bg-[#004485] text-white" 
                  : "text-muted-foreground hover:text-foreground"
              }`}
              onClick={() => setCarrier("post")}
              data-testid="btn-carrier-post"
            >
              <div className="w-5 h-5 mr-2 bg-blue-600 rounded-sm flex items-center justify-center text-[10px] text-white font-bold leading-none">ПР</div>
              Почта России
            </Button>
          </div>

          <div className="relative">
            <Input
              placeholder="Номер отправления..."
              value={trackingNumber}
              onChange={(e) => setTrackingNumber(e.target.value)}
              className="pr-12 bg-background border-border/50"
              data-testid="input-tracking"
            />
            <Button
              size="icon"
              variant="ghost"
              className="absolute right-1 top-1/2 -translate-y-1/2 h-8 w-8 text-primary hover:text-primary hover:bg-primary/10"
              data-testid="btn-track"
            >
              <Search className="w-4 h-4" />
            </Button>
          </div>
        </div>

        <div className="rounded-xl border border-dashed border-border/50 p-4 bg-muted/20 flex flex-col items-center justify-center text-center gap-2">
          <div className="w-10 h-10 rounded-full bg-muted flex items-center justify-center mb-1">
            <Clock className="w-5 h-5 text-muted-foreground" />
          </div>
          <p className="text-sm font-medium text-muted-foreground">Нет активных заказов</p>
          <p className="text-xs text-muted-foreground/70">Введите трек-номер для отслеживания</p>
        </div>
      </CardContent>
    </Card>
  );
}
