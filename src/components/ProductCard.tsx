import { Button } from './ui/button';
import { Card, CardContent, CardFooter } from './ui/card';
import { Badge } from './ui/badge';
import { Heart, ShoppingCart, Palette, Star } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface Product {
  id: string;
  name: string;
  price: number;
  originalPrice?: number;
  image: string;
  category: 'wedding' | 'baptism';
  description: string;
  customizable: boolean;
}

interface ProductCardProps {
  product: Product;
  onAddToCart: (product: Product) => void;
  onCustomize?: (product: Product) => void;
}

export function ProductCard({ product, onAddToCart, onCustomize }: ProductCardProps) {
  const discountPercentage = product.originalPrice 
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0;

  return (
    <Card className="group hover:elegant-shadow-lg transition-all duration-500 overflow-hidden bg-card/80 backdrop-blur-sm border-border/50 hover:border-primary/30">
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-transparent via-transparent to-primary/5 opacity-0 group-hover:opacity-100 transition-all duration-500 z-10"></div>
        
        <ImageWithFallback 
          src={product.image}
          alt={product.name}
          className="w-full h-72 object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
        />
        
        {/* Badges */}
        <div className="absolute top-4 left-4 flex gap-2 z-20">
          {product.customizable && (
            <Badge 
              variant="secondary" 
              className="text-xs backdrop-elegant border-border/50 warm-shadow"
            >
              ✨ Customizable
            </Badge>
          )}
          {discountPercentage > 0 && (
            <Badge 
              variant="destructive" 
              className="text-xs elegant-shadow animate-pulse"
            >
              -{discountPercentage}% OFF
            </Badge>
          )}
        </div>

        {/* Wishlist button */}
        <Button 
          size="sm" 
          variant="secondary" 
          className="absolute top-4 right-4 w-10 h-10 p-0 opacity-0 group-hover:opacity-100 transition-all duration-300 backdrop-elegant hover:bg-primary/10 z-20"
        >
          <Heart className="w-4 h-4" />
        </Button>

        {/* Category badge */}
        <div className="absolute bottom-4 left-4 z-20">
          <Badge 
            variant="outline" 
            className="backdrop-elegant border-border/50 capitalize text-xs warm-shadow"
          >
            {product.category === 'wedding' ? '💒 Wedding' : '🕊️ Baptism'}
          </Badge>
        </div>

        {/* Hover overlay with quick actions */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-all duration-300 z-10 flex items-end justify-center pb-6">
          {product.customizable && onCustomize && (
            <Button
              onClick={() => onCustomize(product)}
              size="sm"
              className="bg-white/90 text-foreground hover:bg-white transform translate-y-4 group-hover:translate-y-0 transition-all duration-300 elegant-shadow"
            >
              <Palette className="w-4 h-4 mr-2" />
              Quick Customize
            </Button>
          )}
        </div>
      </div>

      <CardContent className="p-6 space-y-4">
        <div className="space-y-2">
          <h3 className="text-elegant line-clamp-2 group-hover:text-primary transition-colors">
            {product.name}
          </h3>
          <p className="small text-muted-foreground line-clamp-2 leading-relaxed">
            {product.description}
          </p>
        </div>
        
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="text-2xl text-elegant text-primary">
              ${product.price}
            </span>
            {product.originalPrice && (
              <span className="small text-muted-foreground line-through">
                ${product.originalPrice}
              </span>
            )}
          </div>
          
          <div className="flex items-center gap-1">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="w-3 h-3 text-accent fill-current" />
            ))}
            <span className="text-xs text-muted-foreground ml-1">(4.9)</span>
          </div>
        </div>
      </CardContent>

      <CardFooter className="p-6 pt-0">
        {product.customizable && onCustomize ? (
          <div className="w-full space-y-3">
            <Button 
              onClick={() => onCustomize(product)}
              className="w-full elegant-shadow hover:elegant-shadow-lg gradient-primary hover:scale-[1.02] transform transition-all duration-300"
              size="sm"
            >
              <Palette className="w-4 h-4 mr-2" />
              Personalize This Candle
            </Button>
            <Button 
              onClick={() => onAddToCart(product)} 
              variant="outline"
              className="w-full border-primary/30 hover:border-primary/60 hover:bg-primary/5 transition-all duration-300"
              size="sm"
            >
              <ShoppingCart className="w-4 h-4 mr-2" />
              Add Standard Version
            </Button>
          </div>
        ) : (
          <Button 
            onClick={() => onAddToCart(product)} 
            className="w-full elegant-shadow hover:elegant-shadow-lg gradient-primary hover:scale-[1.02] transform transition-all duration-300"
            size="sm"
          >
            <ShoppingCart className="w-4 h-4 mr-2" />
            Add to Cart
          </Button>
        )}
      </CardFooter>
    </Card>
  );
}