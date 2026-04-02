import { Product } from "@workspace/api-client-react/src/generated/api.schemas";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { Badge } from "@/components/ui/badge";

interface ProductCardProps {
  product: Product;
  onAddToCart: (productId: number) => void;
}

export function ProductCard({ product, onAddToCart }: ProductCardProps) {
  const { toast } = useToast();

  const handleAdd = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    onAddToCart(product.id);
    toast({
      title: "Добавлено в корзину",
      description: `${product.name} успешно добавлен.`,
    });
  };

  return (
    <Link href={product.type === "device" ? `/devices` : `/fashion`} className="group block relative border rounded-xl overflow-hidden bg-card hover:border-primary/50 transition-colors h-full flex flex-col">
      {product.isUserAd && (
        <Badge variant="secondary" className="absolute top-3 left-3 z-10 bg-amber-500/20 text-amber-700 hover:bg-amber-500/30">
          Б/У
        </Badge>
      )}
      
      <div className="aspect-square bg-muted/30 overflow-hidden p-6 flex items-center justify-center relative">
        <img 
          src={product.imageUrl} 
          alt={product.name} 
          className="w-full h-full object-contain transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
          <Button 
            onClick={handleAdd}
            className="translate-y-4 group-hover:translate-y-0 transition-transform shadow-lg"
            data-testid={`button-quick-add-${product.id}`}
          >
            {product.type === 'fashion' ? 'В корзину' : 'Быстро добавить'}
          </Button>
        </div>
      </div>
      <div className="p-4 flex flex-col flex-1">
        <p className="text-xs text-muted-foreground mb-1 uppercase tracking-wider">{product.brand}</p>
        <h3 className="font-semibold text-base line-clamp-2 mb-2 flex-1">{product.name}</h3>
        <div className="flex items-center gap-2 mt-auto">
          <span className="font-bold">{product.price.toLocaleString("ru-RU")} ₽</span>
          {product.originalPrice && product.originalPrice > product.price && (
            <span className="text-sm text-muted-foreground line-through">
              {product.originalPrice.toLocaleString("ru-RU")} ₽
            </span>
          )}
        </div>
      </div>
    </Link>
  );
}
