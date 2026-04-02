import { useState } from "react";
import { MessageSquare } from "lucide-react";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Skeleton } from "@/components/ui/skeleton";
import { motion } from "framer-motion";

export interface UserAdCardProps {
  id: string;
  name: string;
  price: string;
  image: string;
  condition: string;
  sellerName: string;
  sellerInitials: string;
  index: number;
}

export function UserAdCard({ id, name, price, image, condition, sellerName, sellerInitials, index }: UserAdCardProps) {
  const [imageLoaded, setImageLoaded] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
    >
      <Card className="group h-full overflow-hidden border border-border bg-card/50 hover:bg-card transition-all duration-300">
        <CardContent className="p-0 relative">
          <Badge variant="outline" className="absolute top-2 left-2 z-10 bg-amber-500/10 text-amber-600 border-amber-500/20 font-semibold shadow-sm backdrop-blur-md">
            Б/У
          </Badge>
          
          <div className="aspect-[4/3] relative overflow-hidden bg-muted/30">
            {!imageLoaded && <Skeleton className="absolute inset-0" />}
            <img
              src={image}
              alt={name}
              className={`object-cover w-full h-full transition-all duration-500 group-hover:scale-105 ${
                imageLoaded ? "opacity-100" : "opacity-0"
              }`}
              onLoad={() => setImageLoaded(true)}
              loading="lazy"
            />
          </div>
        </CardContent>
        
        <CardFooter className="p-4 flex flex-col items-start gap-4">
          <div className="space-y-1 w-full">
            <h3 className="font-medium text-sm leading-tight line-clamp-2">
              {name}
            </h3>
            <div className="flex items-center justify-between pt-1">
              <p className="font-bold text-primary">{price}</p>
              <span className="text-xs text-muted-foreground bg-muted px-2 py-0.5 rounded-full">{condition}</span>
            </div>
          </div>
          
          <div className="flex items-center justify-between w-full pt-2 border-t border-border/50">
            <div className="flex items-center gap-2">
              <Avatar className="w-6 h-6 border border-border">
                <AvatarFallback className="text-[10px] bg-primary/10 text-primary">{sellerInitials}</AvatarFallback>
              </Avatar>
              <span className="text-xs text-muted-foreground">{sellerName}</span>
            </div>
            
            <Button 
              size="sm" 
              variant="secondary"
              className="h-7 text-xs rounded-full"
              data-testid={`btn-message-${id}`}
            >
              <MessageSquare className="w-3 h-3 mr-1.5" />
              Написать
            </Button>
          </div>
        </CardFooter>
      </Card>
    </motion.div>
  );
}
