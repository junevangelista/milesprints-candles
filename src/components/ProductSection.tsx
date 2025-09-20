import { ProductCard } from './ProductCard';
import { Button } from './ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Sparkles, Heart, Crown } from 'lucide-react';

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

interface ProductSectionProps {
  onAddToCart: (product: Product) => void;
  onCustomizeProduct?: (product: Product) => void;
  onExploreCollection?: () => void;
}

export function ProductSection({ onAddToCart, onCustomizeProduct, onExploreCollection }: ProductSectionProps) {
  // Sample products data
  const products: Product[] = [
    {
      id: '1',
      name: 'Elegant Unity Candle Set',
      price: 89.99,
      originalPrice: 109.99,
      image: 'https://images.unsplash.com/photo-1561286804-b862db74fa37?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3ZWRkaW5nJTIwY2FuZGxlcyUyMGVsZWdhbnQlMjB3aGl0ZXxlbnwxfHx8fDE3NTU2Mzc5NzZ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      category: 'wedding',
      description: 'Beautiful unity candle set with personalized engraving. Perfect for wedding ceremonies.',
      customizable: true
    },
    {
      id: '2',
      name: 'Sacred Baptism Candle',
      price: 45.99,
      image: 'https://images.unsplash.com/photo-1657049017353-7603c5f1fea5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiYXB0aXNtJTIwY2FuZGxlcyUyMHJlbGlnaW91cyUyMGNlcmVtb255fGVufDF8fHx8MTc1NTYzNzk3N3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      category: 'baptism',
      description: 'Traditional baptism candle with custom name and date engraving.',
      customizable: true
    },
    {
      id: '3',
      name: 'Personalized Wedding Favors',
      price: 129.99,
      originalPrice: 149.99,
      image: 'https://images.unsplash.com/photo-1701987432961-831aa2aa9b34?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwZXJzb25hbGl6ZWQlMjBjYW5kbGVzJTIwY3VzdG9tJTIwZGVzaWdufGVufDF8fHx8MTc1NTYzNzk3N3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      category: 'wedding',
      description: 'Set of 24 mini personalized candles perfect for wedding favors.',
      customizable: true
    },
    {
      id: '4',
      name: 'Artisan Crafted Ceremony Candle',
      price: 75.99,
      image: 'https://images.unsplash.com/photo-1732117924212-39bfaec174c9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjYW5kbGUlMjBtYWtpbmclMjBhcnRpc2FuJTIwY3JhZnR8ZW58MXx8fHwxNzU1NjM3OTc3fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      category: 'baptism',
      description: 'Hand-crafted ceremony candle with intricate religious designs.',
      customizable: true
    },
    {
      id: '5',
      name: 'Romantic Dinner Candle Set',
      price: 59.99,
      image: 'https://images.unsplash.com/photo-1561286804-b862db74fa37?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3ZWRkaW5nJTIwY2FuZGxlcyUyMGVsZWdhbnQlMjB3aGl0ZXxlbnwxfHx8fDE3NTU2Mzc5NzZ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      category: 'wedding',
      description: 'Set of romantic dinner candles for intimate wedding celebrations.',
      customizable: false
    },
    {
      id: '6',
      name: 'Godparent Gift Candle Set',
      price: 99.99,
      image: 'https://images.unsplash.com/photo-1657049017353-7603c5f1fea5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiYXB0aXNtJTIwY2FuZGxlcyUyMHJlbGlnaW91cyUyMGNlcmVtb255fGVufDF8fHx8MTc1NTYzNzk3N3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      category: 'baptism',
      description: 'Special gift set for godparents with matching personalized candles.',
      customizable: true
    }
  ];

  const weddingProducts = products.filter(p => p.category === 'wedding');
  const baptismProducts = products.filter(p => p.category === 'baptism');

  return (
    <section id="products" className="py-24 bg-gradient-to-b from-secondary/30 via-background to-secondary/20 relative overflow-hidden">
      {/* Decorative background */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(139,58,58,0.05)_0%,transparent_50%)]"></div>
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_80%,rgba(212,175,55,0.08)_0%,transparent_50%)]"></div>
      
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-20">
          <div className="flex items-center justify-center gap-2 mb-6">
            <Crown className="w-6 h-6 text-accent" />
            <span className="text-refined uppercase tracking-wider text-muted-foreground">Premium Collections</span>
            <Crown className="w-6 h-6 text-accent" />
          </div>
          
          <h2 className="text-elegant text-5xl lg:text-6xl mb-6 elegant-glow">
            Our Sacred Collections
          </h2>
          
          <p className="lead text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Discover our handcrafted candles designed specifically for life's most meaningful ceremonies. 
            Each piece is a work of art, lovingly created to illuminate your special moments.
          </p>
        </div>

        <Tabs defaultValue="all" className="w-full">
          <TabsList className="grid w-full max-w-lg mx-auto grid-cols-3 mb-16 elegant-shadow bg-card/80 backdrop-blur-sm border elegant-border">
            <TabsTrigger 
              value="all" 
              className="text-refined data-[state=active]:bg-primary data-[state=active]:text-primary-foreground transition-all duration-300"
            >
              <Sparkles className="w-4 h-4 mr-2" />
              All Collections
            </TabsTrigger>
            <TabsTrigger 
              value="wedding"
              className="text-refined data-[state=active]:bg-primary data-[state=active]:text-primary-foreground transition-all duration-300"
            >
              💒 Weddings
            </TabsTrigger>
            <TabsTrigger 
              value="baptism"
              className="text-refined data-[state=active]:bg-primary data-[state=active]:text-primary-foreground transition-all duration-300"
            >
              🕊️ Baptisms
            </TabsTrigger>
          </TabsList>

          <TabsContent value="all" className="space-y-12">
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {products.map((product) => (
                <ProductCard 
                  key={product.id} 
                  product={product} 
                  onAddToCart={onAddToCart}
                  onCustomize={onCustomizeProduct}
                />
              ))}
            </div>
          </TabsContent>

          <TabsContent value="wedding" id="wedding" className="space-y-12">
            <div className="text-center mb-12">
              <h3 className="text-elegant text-3xl mb-4">Wedding Collection</h3>
              <p className="lead text-muted-foreground max-w-2xl mx-auto">
                Elegant candles to illuminate your union and create lasting memories
              </p>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {weddingProducts.map((product) => (
                <ProductCard 
                  key={product.id} 
                  product={product} 
                  onAddToCart={onAddToCart}
                  onCustomize={onCustomizeProduct}
                />
              ))}
            </div>
          </TabsContent>

          <TabsContent value="baptism" id="baptism" className="space-y-12">
            <div className="text-center mb-12">
              <h3 className="text-elegant text-3xl mb-4">Baptism Collection</h3>
              <p className="lead text-muted-foreground max-w-2xl mx-auto">
                Sacred candles to bless and commemorate this holy sacrament
              </p>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {baptismProducts.map((product) => (
                <ProductCard 
                  key={product.id} 
                  product={product} 
                  onAddToCart={onAddToCart}
                  onCustomize={onCustomizeProduct}
                />
              ))}
            </div>
          </TabsContent>
        </Tabs>

        <div className="text-center mt-16">
          <Button 
            variant="outline" 
            size="lg" 
            onClick={onExploreCollection}
            className="px-12 py-6 text-lg elegant-shadow hover:elegant-shadow-lg border-primary/30 hover:border-primary/60 hover:bg-primary/5 transform hover:scale-105 transition-all duration-300"
          >
            <Heart className="w-5 h-5 mr-2" />
            Explore Full Collection
          </Button>
        </div>
      </div>
    </section>
  );
}