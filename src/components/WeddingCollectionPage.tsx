import { useState, useMemo } from 'react';
import { ProductCard } from './ProductCard';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Badge } from './ui/badge';
import { ArrowLeft, Search, Heart, Crown, Sparkles, Star, Circle, Gift } from 'lucide-react';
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

interface WeddingCollectionPageProps {
  onAddToCart: (product: Product) => void;
  onCustomizeProduct?: (product: Product) => void;
  onBack: () => void;
}

export function WeddingCollectionPage({ onAddToCart, onCustomizeProduct, onBack }: WeddingCollectionPageProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<'name' | 'price-low' | 'price-high' | 'newest'>('newest');
  const [gridView, setGridView] = useState<'2' | '3' | '4'>('3');

  // Curated wedding products collection
  const weddingProducts: Product[] = [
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
      id: '5',
      name: 'Romantic Dinner Candle Set',
      price: 59.99,
      image: 'https://images.unsplash.com/photo-1561286804-b862db74fa37?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3ZWRkaW5nJTIwY2FuZGxlcyUyMGVsZWdhbnQlMjB3aGl0ZXxlbnwxfHx8fDE3NTU2Mzc5NzZ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      category: 'wedding',
      description: 'Set of romantic dinner candles for intimate wedding celebrations.',
      customizable: false
    },
    {
      id: '7',
      name: 'Vintage Lace Wedding Candle',
      price: 95.99,
      originalPrice: 115.99,
      image: 'https://images.unsplash.com/photo-1561286804-b862db74fa37?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3ZWRkaW5nJTIwY2FuZGxlcyUyMGVsZWdhbnQlMjB3aGl0ZXxlbnwxfHx8fDE3NTU2Mzc5NzZ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      category: 'wedding',
      description: 'Vintage-inspired candle with delicate lace detailing and pearl accents.',
      customizable: true
    },
    {
      id: '9',
      name: 'Golden Anniversary Candle Set',
      price: 179.99,
      originalPrice: 199.99,
      image: 'https://images.unsplash.com/photo-1701987432961-831aa2aa9b34?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwZXJzb25hbGl6ZWQlMjBjYW5kbGVzJTIwY3VzdG9tJTIwZGVzaWdufGVufDF8fHx8MTc1NTYzNzk3N3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      category: 'wedding',
      description: 'Luxurious gold-accented candle set for milestone anniversary celebrations.',
      customizable: true
    },
    {
      id: '11',
      name: 'Royal Wedding Collection',
      price: 299.99,
      originalPrice: 349.99,
      image: 'https://images.unsplash.com/photo-1561286804-b862db74fa37?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3ZWRkaW5nJTIwY2FuZGxlcyUyMGVsZWdhbnQlMjB3aGl0ZXxlbnwxfHx8fDE3NTU2Mzc5NzZ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      category: 'wedding',
      description: 'Premium collection with crystal holders and 24k gold leaf details.',
      customizable: true
    },
    {
      id: 'w13',
      name: 'Bohemian Wedding Candles',
      price: 75.99,
      image: 'https://images.unsplash.com/photo-1561286804-b862db74fa37?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3ZWRkaW5nJTIwY2FuZGxlcyUyMGVsZWdhbnQlMjB3aGl0ZXxlbnwxfHx8fDE3NTU2Mzc5NzZ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      category: 'wedding',
      description: 'Free-spirited designs with natural elements and rustic charm.',
      customizable: true
    },
    {
      id: 'w14',
      name: 'Modern Minimalist Set',
      price: 85.99,
      image: 'https://images.unsplash.com/photo-1701987432961-831aa2aa9b34?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwZXJzb25hbGl6ZWQlMjBjYW5kbGVzJTIwY3VzdG9tJTIwZGVzaWdufGVufDF8fHx8MTc1NTYzNzk3N3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      category: 'wedding',
      description: 'Clean lines and contemporary elegance for modern ceremonies.',
      customizable: true
    },
    {
      id: 'w15',
      name: 'Garden Party Candle Collection',
      price: 65.99,
      originalPrice: 79.99,
      image: 'https://images.unsplash.com/photo-1561286804-b862db74fa37?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3ZWRkaW5nJTIwY2FuZGxlcyUyMGVsZWdhbnQlMjB3aGl0ZXxlbnwxfHx8fDE3NTU2Mzc5NzZ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      category: 'wedding',
      description: 'Floral-inspired designs perfect for outdoor garden weddings.',
      customizable: true
    }
  ];

  const filteredAndSortedProducts = useMemo(() => {
    let filtered = weddingProducts;

    // Apply search filter
    if (searchQuery) {
      filtered = filtered.filter(product =>
        product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        product.description.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    // Apply sorting
    switch (sortBy) {
      case 'name':
        filtered.sort((a, b) => a.name.localeCompare(b.name));
        break;
      case 'price-low':
        filtered.sort((a, b) => a.price - b.price);
        break;
      case 'price-high':
        filtered.sort((a, b) => b.price - a.price);
        break;
      case 'newest':
      default:
        // Keep original order for newest
        break;
    }

    return filtered;
  }, [searchQuery, sortBy]);

  const gridCols = {
    '2': 'md:grid-cols-2',
    '3': 'md:grid-cols-2 lg:grid-cols-3',
    '4': 'md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4'
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-secondary/30 via-background to-secondary/20">
      {/* Hero Section */}
      <div className="relative bg-gradient-to-br from-primary via-primary to-accent/30 overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,0.1)_0%,transparent_50%)]"></div>
        <div className="absolute inset-0 bg-[linear-gradient(45deg,transparent_25%,rgba(255,255,255,0.05)_50%,transparent_75%)] bg-[length:60px_60px]"></div>
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <div className="flex items-center gap-4">
                <Button 
                  variant="ghost" 
                  onClick={onBack}
                  className="text-primary-foreground hover:bg-white/10 p-2"
                >
                  <ArrowLeft className="w-5 h-5" />
                </Button>
                <div className="flex items-center gap-2">
                  <Heart className="w-6 h-6 text-primary-foreground" />
                  <span className="text-primary-foreground/80 text-refined uppercase tracking-wider">Wedding Collection</span>
                </div>
              </div>
              
              <div className="space-y-6">
                <h1 className="text-elegant text-4xl lg:text-6xl text-primary-foreground elegant-glow">
                  Your Love Story
                  <span className="block text-primary-foreground/90">Illuminated</span>
                </h1>
                <p className="text-primary-foreground/90 text-lg max-w-2xl leading-relaxed">
                  Discover our exquisite collection of wedding candles, each piece crafted to celebrate 
                  your unique love story. From intimate unity candles to elegant reception centerpieces.
                </p>
              </div>

              <div className="flex items-center gap-6 pt-6 border-t border-primary-foreground/20">
                <div className="flex items-center gap-2">
                  <Star className="w-5 h-5 text-primary-foreground fill-current" />
                  <span className="text-primary-foreground/90 text-sm">500+ Happy Couples</span>
                </div>
                <div className="flex items-center gap-2">
                  <Heart className="w-5 h-5 text-primary-foreground" />
                  <span className="text-primary-foreground/90 text-sm">Personalized Designs</span>
                </div>
              </div>
            </div>

            <div className="relative">
              <div className="absolute -inset-4 bg-gradient-to-r from-primary-foreground/20 to-accent/20 rounded-3xl blur-xl opacity-50"></div>
              <ImageWithFallback 
                src="https://images.unsplash.com/photo-1561286804-b862db74fa37?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3ZWRkaW5nJTIwY2FuZGxlcyUyMGVsZWdhbnQlMjB3aGl0ZXxlbnwxfHx8fDE3NTU2Mzc5NzZ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                alt="Beautiful wedding candles"
                className="relative w-full h-80 lg:h-96 object-cover rounded-3xl elegant-shadow-lg"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Filters and Controls */}
      <div className="bg-background/80 backdrop-blur-sm border-b elegant-border sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col lg:flex-row gap-4 lg:items-center lg:justify-between">
            {/* Search and Filters */}
            <div className="flex flex-col sm:flex-row gap-4 flex-1">
              <div className="relative flex-1 max-w-md">
                <Search className="absolute left-3 top-3 w-4 h-4 text-muted-foreground" />
                <Input
                  placeholder="Search wedding candles..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10"
                />
              </div>

              <Select value={sortBy} onValueChange={(value: any) => setSortBy(value)}>
                <SelectTrigger className="w-full sm:w-48">
                  <SelectValue placeholder="Sort by" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="newest">Newest First</SelectItem>
                  <SelectItem value="name">Name A-Z</SelectItem>
                  <SelectItem value="price-low">Price: Low to High</SelectItem>
                  <SelectItem value="price-high">Price: High to Low</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Grid View Toggle */}
            <div className="flex items-center gap-2">
              <span className="text-sm text-muted-foreground mr-2">View:</span>
              <div className="flex border rounded-lg">
                <Button
                  variant={gridView === '2' ? 'default' : 'ghost'}
                  size="sm"
                  onClick={() => setGridView('2')}
                  className="rounded-r-none"
                >
                  <Crown className="w-4 h-4" />
                </Button>
                <Button
                  variant={gridView === '3' ? 'default' : 'ghost'}
                  size="sm"
                  onClick={() => setGridView('3')}
                  className="rounded-none border-x-0"
                >
                  <Heart className="w-4 h-4" />
                </Button>
                <Button
                  variant={gridView === '4' ? 'default' : 'ghost'}
                  size="sm"
                  onClick={() => setGridView('4')}
                  className="rounded-l-none"
                >
                  <Sparkles className="w-4 h-4" />
                </Button>
              </div>
            </div>
          </div>

          {/* Active Filters */}
          {searchQuery && (
            <div className="flex items-center gap-2 mt-4">
              <Badge variant="secondary" className="flex items-center gap-1">
                Search: "{searchQuery}"
                <button 
                  onClick={() => setSearchQuery('')}
                  className="ml-1 hover:text-destructive"
                >
                  ×
                </button>
              </Badge>
            </div>
          )}
        </div>
      </div>

      {/* Collection Features */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid md:grid-cols-3 gap-8 mb-16">
          <div className="text-center p-6 rounded-2xl bg-card elegant-shadow hover:elegant-shadow-lg transition-all duration-300">
            <div className="w-12 h-12 gradient-primary rounded-full flex items-center justify-center mx-auto mb-4">
              <Circle className="w-6 h-6 text-primary-foreground" />
            </div>
            <h3 className="text-elegant text-xl mb-2">Unity Ceremonies</h3>
            <p className="text-muted-foreground">Perfect candles for your unity lighting ceremony, symbolizing two lives becoming one.</p>
          </div>
          
          <div className="text-center p-6 rounded-2xl bg-card elegant-shadow hover:elegant-shadow-lg transition-all duration-300">
            <div className="w-12 h-12 gradient-accent rounded-full flex items-center justify-center mx-auto mb-4">
              <Gift className="w-6 h-6 text-accent-foreground" />
            </div>
            <h3 className="text-elegant text-xl mb-2">Wedding Favors</h3>
            <p className="text-muted-foreground">Personalized mini candles as memorable gifts for your wedding guests.</p>
          </div>
          
          <div className="text-center p-6 rounded-2xl bg-card elegant-shadow hover:elegant-shadow-lg transition-all duration-300">
            <div className="w-12 h-12 gradient-secondary rounded-full flex items-center justify-center mx-auto mb-4">
              <Crown className="w-6 h-6 text-secondary-foreground" />
            </div>
            <h3 className="text-elegant text-xl mb-2">Reception Décor</h3>
            <p className="text-muted-foreground">Elegant centerpieces and ambient lighting for your reception celebration.</p>
          </div>
        </div>

        {/* Results Summary */}
        <div className="flex items-center justify-between mb-8">
          <p className="text-muted-foreground">
            Showing {filteredAndSortedProducts.length} wedding candles
          </p>
        </div>

        {/* Products */}
        {filteredAndSortedProducts.length > 0 ? (
          <div className={`grid gap-8 ${gridCols[gridView]}`}>
            {filteredAndSortedProducts.map((product) => (
              <ProductCard 
                key={product.id} 
                product={product} 
                onAddToCart={onAddToCart}
                onCustomize={onCustomizeProduct}
              />
            ))}
          </div>
        ) : (
          <div className="text-center py-16">
            <Heart className="w-16 h-16 text-muted-foreground/50 mx-auto mb-4" />
            <h3 className="text-elegant text-2xl mb-2">No wedding candles found</h3>
            <p className="text-muted-foreground mb-6">
              Try adjusting your search criteria
            </p>
            <Button 
              variant="outline" 
              onClick={() => setSearchQuery('')}
            >
              Clear search
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}