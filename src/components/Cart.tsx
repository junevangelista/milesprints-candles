import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetDescription } from './ui/sheet';
import { Button } from './ui/button';
import { Separator } from './ui/separator';
import { Badge } from './ui/badge';
import { Minus, Plus, X } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface CartItem {
  id: string;
  name: string;
  price: number;
  image: string;
  quantity: number;
  customization?: string;
}

interface CartProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  onUpdateQuantity: (id: string, quantity: number) => void;
  onRemoveItem: (id: string) => void;
}

export function Cart({ isOpen, onClose, items, onUpdateQuantity, onRemoveItem }: CartProps) {
  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const tax = subtotal * 0.08; // 8% tax
  const shipping = subtotal > 100 ? 0 : 15; // Free shipping over $100
  const total = subtotal + tax + shipping;

  return (
    <Sheet open={isOpen} onOpenChange={onClose}>
      <SheetContent className="w-full sm:max-w-lg bg-background/95 backdrop-elegant">
        <SheetHeader className="pb-6 border-b elegant-border">
          <SheetTitle className="text-elegant text-2xl flex items-center gap-2">
            🛒 Shopping Cart 
            <Badge variant="secondary" className="text-xs">
              {items.length} {items.length === 1 ? 'item' : 'items'}
            </Badge>
          </SheetTitle>
          <SheetDescription className="text-muted-foreground">
            Review your selected items and proceed to checkout
          </SheetDescription>
        </SheetHeader>

        <div className="flex flex-col h-full">
          {/* Cart Items */}
          <div className="flex-1 overflow-y-auto py-6 space-y-6">
            {items.length === 0 ? (
              <div className="text-center py-16">
                <div className="w-16 h-16 mx-auto mb-4 bg-muted rounded-full flex items-center justify-center">
                  🛒
                </div>
                <h3 className="text-elegant text-xl mb-2">Your cart is empty</h3>
                <p className="text-muted-foreground mb-6">Discover our beautiful collection of personalized candles</p>
                <Button onClick={onClose} className="elegant-shadow hover:elegant-shadow-lg">
                  Start Shopping
                </Button>
              </div>
            ) : (
              <div className="space-y-4">
                {items.map((item) => (
                  <div key={item.id} className="group bg-card/50 backdrop-blur-sm border elegant-border rounded-xl p-4 hover:elegant-shadow transition-all duration-300">
                    <div className="flex gap-4">
                      <div className="relative">
                        <ImageWithFallback 
                          src={item.image}
                          alt={item.name}
                          className="w-20 h-20 object-cover rounded-lg elegant-shadow"
                        />
                        {item.customization && (
                          <div className="absolute -top-1 -right-1 w-4 h-4 bg-accent rounded-full flex items-center justify-center">
                            <span className="text-xs">✨</span>
                          </div>
                        )}
                      </div>
                      
                      <div className="flex-1 min-w-0 space-y-2">
                        <div className="flex items-start justify-between">
                          <h4 className="text-refined line-clamp-2 pr-2">{item.name}</h4>
                          <Button
                            variant="ghost"
                            size="sm"
                            className="h-6 w-6 p-0 opacity-0 group-hover:opacity-100 transition-opacity hover:bg-destructive/10 hover:text-destructive"
                            onClick={() => onRemoveItem(item.id)}
                          >
                            <X className="h-3 w-3" />
                          </Button>
                        </div>
                        
                        {item.customization && (
                          <Badge variant="secondary" className="text-xs backdrop-elegant border-accent/30">
                            ✨ {item.customization}
                          </Badge>
                        )}
                        
                        <div className="flex items-center justify-between mt-3">
                          <span className="text-elegant text-lg text-primary">${item.price.toFixed(2)}</span>
                          
                          <div className="flex items-center gap-3 bg-background/50 rounded-lg p-1">
                            <Button
                              variant="outline"
                              size="sm"
                              className="h-8 w-8 p-0 border-primary/30 hover:border-primary/60 hover:bg-primary/5"
                              onClick={() => onUpdateQuantity(item.id, Math.max(0, item.quantity - 1))}
                            >
                              <Minus className="h-3 w-3" />
                            </Button>
                            <span className="w-8 text-center text-refined">{item.quantity}</span>
                            <Button
                              variant="outline"
                              size="sm"
                              className="h-8 w-8 p-0 border-primary/30 hover:border-primary/60 hover:bg-primary/5"
                              onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
                            >
                              <Plus className="h-3 w-3" />
                            </Button>
                          </div>
                        </div>
                        
                        <div className="text-xs text-muted-foreground pt-1">
                          Subtotal: ${(item.price * item.quantity).toFixed(2)}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Cart Summary */}
          {items.length > 0 && (
            <div className="border-t elegant-border pt-6 space-y-6 bg-secondary/20 p-4 rounded-lg mt-4">
              <div className="space-y-3">
                <div className="flex justify-between items-center py-2">
                  <span className="text-refined text-muted-foreground">Subtotal</span>
                  <span className="text-refined">${subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between items-center py-2">
                  <span className="text-refined text-muted-foreground">Tax (8%)</span>
                  <span className="text-refined">${tax.toFixed(2)}</span>
                </div>
                <div className="flex justify-between items-center py-2">
                  <span className="text-refined text-muted-foreground">Shipping</span>
                  <span className="text-refined">{shipping === 0 ? (
                    <span className="text-accent font-medium">Free</span>
                  ) : (
                    `${shipping.toFixed(2)}`
                  )}</span>
                </div>
                <Separator className="my-4" />
                <div className="flex justify-between items-center py-3 bg-card/50 -mx-3 px-3 rounded-lg">
                  <span className="text-elegant text-lg">Total</span>
                  <span className="text-elegant text-xl text-primary">${total.toFixed(2)}</span>
                </div>
              </div>

              {subtotal < 100 && (
                <div className="text-center py-3 px-4 bg-accent/10 rounded-lg border border-accent/20">
                  <p className="text-sm text-accent-foreground">
                    💫 Add <span className="font-semibold">${(100 - subtotal).toFixed(2)}</span> more for free shipping
                  </p>
                </div>
              )}

              <div className="space-y-3">
                <Button 
                  className="w-full elegant-shadow hover:elegant-shadow-lg gradient-primary transform hover:scale-[1.02] transition-all duration-300" 
                  size="lg"
                >
                  Complete Order - ${total.toFixed(2)}
                </Button>
                <Button 
                  variant="outline" 
                  className="w-full border-primary/30 hover:border-primary/60 hover:bg-primary/5 transition-all duration-300" 
                  onClick={onClose}
                >
                  Continue Shopping
                </Button>
              </div>
            </div>
          )}
        </div>
      </SheetContent>
    </Sheet>
  );
}