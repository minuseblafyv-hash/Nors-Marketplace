import { useState } from "react";
import { Star, ShoppingCart, CheckCircle2, Tag } from "lucide-react";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { motion } from "framer-motion";
import { useAddToCart } from "@workspace/api-client-react";
import { useQueryClient } from "@tanstack/react-query";
import { getGetCartQueryKey } from "@workspace/api-client-react";
import { useCart } from "@/context/CartContext";
import { useToast } from "@/hooks/use-toast";

export interface ProductItem {
  id: number;
  name: string;
  brand: string;
  price: string | number;
  imageUrl: string;
  rating?: string | number | null;
  inStock: boolean;
  isUserAd?: boolean;
  sellerName?: string | null;
  condition?: string | null;
}

export function ProductCard({ product, index = 0 }: { product: ProductItem; index?: number }) {
  const [imageLoaded, setImageLoaded] = useState(false);
  const { sessionId, refetchCart } = useCart();
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const addToCart = useAddToCart();

  const priceFormatted =
    typeof product.price === "number"
      ? `${product.price.toLocaleString("ru-RU")} ₽`
      : `${Number(product.price).toLocaleString("ru-RU")} ₽`;

  function handleAddToCart() {
    addToCart.mutate(
      { data: { sessionId, productId: product.id, quantity: 1 } },
      {
        onSuccess: () => {
          queryClient.invalidateQueries({ queryKey: getGetCartQueryKey({ params: { sessionId } }) });
          refetchCart();
          toast({ title: "Добавлено в корзину", description: product.name });
        },
        onError: () => {
          toast({ title: "Ошибка", description: "Не удалось добавить товар", variant: "destructive" });
        },
      }
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.4, delay: index * 0.07 }}
    >
      <Card className="group h-full overflow-hidden border-border/50 bg-card hover:border-primary/30 transition-all duration-500 hover:shadow-2xl hover:shadow-primary/5 hover:-translate-y-1">
        <CardContent className="p-0 relative">
          {product.inStock ? (
            <Badge className="absolute top-3 left-3 z-10 bg-green-500/10 text-green-600 border-green-500/20 gap-1 backdrop-blur-md">
              <CheckCircle2 className="w-3 h-3" />
              В наличии
            </Badge>
          ) : (
            <Badge variant="secondary" className="absolute top-3 left-3 z-10">Нет в наличии</Badge>
          )}
          {product.isUserAd && (
            <Badge className="absolute top-3 right-3 z-10 bg-amber-500/10 text-amber-600 border-amber-500/20 gap-1">
              <Tag className="w-3 h-3" />
              Б/У
            </Badge>
          )}
          <div className="aspect-square relative overflow-hidden bg-muted/20">
            {!imageLoaded && <Skeleton className="absolute inset-0" />}
            <img
              src={product.imageUrl}
              alt={product.name}
              className={`object-cover w-full h-full transition-all duration-700 group-hover:scale-105 ${
                imageLoaded ? "opacity-100" : "opacity-0"
              }`}
              onLoad={() => setImageLoaded(true)}
              loading="lazy"
            />
          </div>
        </CardContent>

        <CardFooter className="p-5 flex flex-col items-start gap-4">
          <div className="space-y-1.5 w-full">
            <div className="flex items-center justify-between w-full">
              <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">{product.brand}</span>
              {product.rating && (
                <div className="flex items-center gap-1 text-xs font-medium text-amber-500">
                  <Star className="w-3.5 h-3.5 fill-amber-500" />
                  {Number(product.rating).toFixed(1)}
                </div>
              )}
            </div>
            <h3 className="font-semibold text-base leading-tight line-clamp-2 group-hover:text-primary transition-colors">
              {product.name}
            </h3>
            {product.isUserAd && product.sellerName && (
              <p className="text-xs text-muted-foreground">Продавец: {product.sellerName}</p>
            )}
            {product.isUserAd && product.condition && (
              <p className="text-xs text-muted-foreground">Состояние: {product.condition}</p>
            )}
            <p className="text-xl font-bold pt-1">{priceFormatted}</p>
          </div>

          <Button
            className="w-full rounded-full opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300"
            onClick={handleAddToCart}
            disabled={!product.inStock || addToCart.isPending}
            data-testid={`btn-add-cart-${product.id}`}
          >
            <ShoppingCart className="w-4 h-4 mr-2" />
            {addToCart.isPending ? "Добавляем..." : "Быстро добавить"}
          </Button>
        </CardFooter>
      </Card>
    </motion.div>
  );
}
