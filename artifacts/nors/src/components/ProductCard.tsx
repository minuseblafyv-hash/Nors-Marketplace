import { useState } from "react";
import { Star, ShoppingCart, CheckCircle2 } from "lucide-react";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { motion } from "framer-motion";

export interface ProductCardProps {
  id: string;
  name: string;
  brand: string;
  price: string;
  image: string;
  rating: number;
  inStock: boolean;
  index: number;
}

export function ProductCard({ id, name, brand, price, image, rating, inStock, index }: ProductCardProps) {
  const [imageLoaded, setImageLoaded] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
    >
      <Card className="group h-full overflow-hidden border-border/50 bg-card hover:border-primary/30 transition-all duration-500 hover:shadow-2xl hover:shadow-primary/5 hover:-translate-y-1">
        <CardContent className="p-0 relative">
          {inStock && (
            <Badge className="absolute top-3 left-3 z-10 bg-green-500/10 text-green-600 border-green-500/20 gap-1 backdrop-blur-md">
              <CheckCircle2 className="w-3 h-3" />
              В наличии
            </Badge>
          )}
          
          <div className="aspect-square relative overflow-hidden bg-muted/20">
            {!imageLoaded && <Skeleton className="absolute inset-0" />}
            <img
              src={image}
              alt={name}
              className={`object-cover w-full h-full transition-all duration-700 group-hover:scale-105 ${
                imageLoaded ? "opacity-100" : "opacity-0"
              }`}
              onLoad={() => setImageLoaded(true)}
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
          </div>
        </CardContent>
        
        <CardFooter className="p-5 flex flex-col items-start gap-4">
          <div className="space-y-1.5 w-full">
            <div className="flex items-center justify-between w-full">
              <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">{brand}</span>
              <div className="flex items-center gap-1 text-xs font-medium text-amber-500">
                <Star className="w-3.5 h-3.5 fill-amber-500" />
                {rating}
              </div>
            </div>
            <h3 className="font-semibold text-lg leading-tight line-clamp-2 group-hover:text-primary transition-colors">
              {name}
            </h3>
            <p className="text-xl font-bold pt-1">{price}</p>
          </div>
          
          <Button 
            className="w-full rounded-full opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300"
            data-testid={`btn-add-cart-${id}`}
          >
            <ShoppingCart className="w-4 h-4 mr-2" />
            Быстро добавить
          </Button>
        </CardFooter>
      </Card>
    </motion.div>
  );
}
