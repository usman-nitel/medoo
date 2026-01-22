import { Link } from "wouter";
import { Product } from "@/lib/mockData";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Star, ShoppingCart } from "lucide-react";
import { motion } from "framer-motion";

interface ProductCardProps {
  product: Product;
  featured?: boolean;
}

export default function ProductCard({ product, featured = false }: ProductCardProps) {
  const isPremium = product.ad_class === 'CLA_3';
  const isSponsored = product.ad_class === 'CLA_1' || product.ad_class === 'CLA_2';

  return (
    <motion.div
      whileHover={{ y: -5 }}
      transition={{ duration: 0.2 }}
    >
      <Card className={`h-full overflow-hidden border transition-all duration-300 ${isPremium ? 'border-accent/50 shadow-lg bg-accent/5' : 'hover:shadow-md hover:border-primary/20'}`}>
        <div className="relative aspect-square overflow-hidden bg-secondary/20 group">
          <img 
            src={product.image_url} 
            alt={product.name}
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
          />
          
          {/* Badges */}
          <div className="absolute top-2 left-2 flex flex-col gap-1">
            {isPremium && (
              <Badge className="bg-accent text-accent-foreground border-accent-foreground/10 shadow-sm">
                Premium
              </Badge>
            )}
            {isSponsored && !isPremium && (
              <Badge variant="secondary" className="bg-background/80 backdrop-blur-sm text-xs font-normal">
                Sponsored
              </Badge>
            )}
          </div>

          {/* Quick Add Button (Visible on Hover) */}
          <div className="absolute bottom-4 right-4 translate-y-12 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
            <Button size="icon" className="rounded-full shadow-lg">
              <ShoppingCart className="h-4 w-4" />
            </Button>
          </div>
        </div>

        <CardContent className="p-4">
          <div className="flex items-center justify-between mb-2">
            <p className="text-xs text-muted-foreground">{product.category}</p>
            <div className="flex items-center gap-1 text-amber-500">
              <Star className="h-3 w-3 fill-current" />
              <span className="text-xs font-medium text-foreground">{product.rating}</span>
            </div>
          </div>
          
          <Link href={`/products/${product.id}`}>
            <h3 className={`font-semibold leading-tight hover:text-primary transition-colors cursor-pointer ${featured ? 'text-lg mb-2' : 'text-base mb-2 line-clamp-2'}`}>
              {product.name}
            </h3>
          </Link>
          
          <p className="font-bold text-lg text-primary">
            ${product.price.toFixed(2)}
          </p>
        </CardContent>
      </Card>
    </motion.div>
  );
}
