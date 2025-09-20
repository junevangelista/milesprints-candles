import { useState, useMemo } from 'react';
import { ProductCard } from './ProductCard';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Badge } from './ui/badge';
import { ArrowLeft, Search, Heart, Cross, Star, Baby, Gift } from 'lucide-react';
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

interface BaptismCollectionPageProps {
  onAddToCart: (product: Product) => void;
  onCustomizeProduct?: (product: Product) => void;
  onBack: () => void;
}

export function BaptismCollectionPage({ onAddToCart, onCustomizeProduct, onBack }: BaptismCollectionPageProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<'name' | 'price-low' | 'price-high' | 'newest'>('newest');
  const [gridView, setGridView] = useState<'2' | '3' | '4'>('3');

  // Curated baptism products collection
  const baptismProducts: Product[] = [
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
      id: '4',
      name: 'Artisan Crafted Ceremony Candle',
      price: 75.99,
      image: 'https://images.unsplash.com/photo-1732117924212-39bfaec174c9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjYW5kbGUlMjBtYWtpbmclMjBhcnRpc2FuJTIwY3JhZnR8ZW58MXx8fHwxNzU1NjM3OTc3fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      category: 'baptism',
      description: 'Hand-crafted ceremony candle with intricate religious designs.',
      customizable: true
    },
    {
      id: '6',
      name: 'Godparent Gift Candle Set',
      price: 99.99,
      image: 'https://images.unsplash.com/photo-1657049017353-7603c5f1fea5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiYXB0aXNtJTIwY2FuZGxlcyUyMHJlbGlnaW91cyUyMGNlcmVtb255fGVufDF8fHx8MTc1NTYzNzk3N3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      category: 'baptism',
      description: 'Special gift set for godparents with matching personalized candles.',
      customizable: true
    },
    {
      id: '8',
      name: 'First Communion Candle',
      price: 39.99,
      image: 'https://images.unsplash.com/photo-1657049017353-7603c5f1fea5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiYXB0aXNtJTIwY2FuZGxlcyUyMHJlbGlnaW91cyUyMGNlcmVtb255fGVufDF8fHx8MTc1NTYzNzk3N3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      category: 'baptism',
      description: 'Pure white communion candle with gold cross detailing.',
      customizable: true
    },
    {
      id: '10',
      name: 'Baby Blessing Candle',
      price: 55.99,
      image: 'https://images.unsplash.com/photo-1657049017353-7603c5f1fea5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiYXB0aXNtJTIwY2FuZGxlcyUyMHJlbGlnaW91cyUyMGNlcmVtb255fGVufDF8fHx8MTc1NTYzNzk3N3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      category: 'baptism',
      description: 'Gentle pastel candle perfect for baby blessing ceremonies.',
      customizable: true
    },
    {
      id: '12',
      name: 'Confirmation Candle Set',
      price: 85.99,
      image: 'https://images.unsplash.com/photo-1732117924212-39bfaec174c9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjYW5kbGUlMjBtYWtpbmclMjBhcnRpc2FuJTIwY3JhZnR8ZW58MXx8fHwxNzU1NjM3OTc3fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      category: 'baptism',
      description: 'Elegant confirmation candle set with religious symbolism.',
      customizable: true
    },
    {
      id: 'b13',
      name: 'Angel Guardian Candle',
      price: 49.99,
      originalPrice: 59.99,
      image: 'https://images.unsplash.com/photo-1657049017353-7603c5f1fea5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiYXB0aXNtJTIwY2FuZGxlcyUyMHJlbGlnaW91cyUyMGNlcmVtb255fGVufDF8fHx8MTc1NTYzNzk3N3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      category: 'baptism',
      description: 'Protective angel-themed candle for spiritual guidance and blessing.',
      customizable: true
    },
    {
      id: 'b14',
      name: 'Holy Water Font Candle',
      price: 67.99,
      image: 'https://images.unsplash.com/photo-1732117924212-39bfaec174c9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjYW5kbGUlMjBtYWtpbmclMjBhcnRpc2FuJTIwY3JhZnR8ZW58MXx8fHwxNzU1NjM3OTc3fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      category: 'baptism',
      description: 'Traditional candle with holy water font design for sacred ceremonies.',
      customizable: true
    },
    {
      id: 'b15',
      name: 'Christening Memory Candle',
      price: 59.99,
      image: 'https://images.unsplash.com/photo-1657049017353-7603c5f1fea5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiYXB0aXNtJTIwY2FuZGxlcyUyMHJlbGlnaW91cyUyMGNlcmVtb255fGVufDF8fHx8MTc1NTYzNzk3N3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      category: 'baptism',
      description: 'Keepsake candle to commemorate the sacred christening ceremony.',
      customizable: true
    }
  ];

  const filteredAndSortedProducts = useMemo(() => {
    let filtered = baptismProducts;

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
      <div className="relative bg-gradient-to-br from-primary via-primary/90 to-accent/40 overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_30%,rgba(255,255,255,0.15)_0%,transparent_50%)]"></div>
        <div className="absolute inset-0 bg-[linear-gradient(45deg,transparent_25%,rgba(255,255,255,0.05)_50%,transparent_75%)] bg-[length:40px_40px]"></div>
        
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
                  <Cross className="w-6 h-6 text-primary-foreground" />
                  <span className="text-primary-foreground/80 text-refined uppercase tracking-wider">Baptism Collection</span>
                </div>
              </div>
              
              <div className="space-y-6">
                <h1 className="text-elegant text-4xl lg:text-6xl text-primary-foreground elegant-glow">
                  Sacred Blessings
                  <span className="block text-primary-foreground/90">Divine Light</span>
                </h1>
                <p className="text-primary-foreground/90 text-lg max-w-2xl leading-relaxed">
                  Honor sacred baptism ceremonies with our collection of blessed candles. Each piece 
                  is crafted to commemorate this holy sacrament and spiritual beginning.
                </p>
              </div>

              <div className="flex items-center gap-6 pt-6 border-t border-primary-foreground/20">
                <div className="flex items-center gap-2">
                  <Star className="w-5 h-5 text-primary-foreground fill-current" />
                  <span className="text-primary-foreground/90 text-sm">1000+ Ceremonies</span>
                </div>
                <div className="flex items-center gap-2">
                  <Heart className="w-5 h-5 text-primary-foreground" />
                  <span className="text-primary-foreground/90 text-sm">Blessed Creations</span>
                </div>
              </div>
            </div>

            <div className="relative">
              <div className="absolute -inset-4 bg-gradient-to-r from-primary-foreground/20 to-accent/20 rounded-3xl blur-xl opacity-50"></div>
              <ImageWithFallback 
                src="https://images.unsplash.com/photo-1657049017353-7603c5f1fea5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiYXB0aXNtJTIwY2FuZGxlcyUyMHJlbGlnaW91cyUyMGNlcmVtb255fGVufDF8fHx8MTc1NTYzNzk3N3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                alt="Sacred baptism candles"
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
                  placeholder="Search baptism candles..."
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
                  <Cross className="w-4 h-4" />
                </Button>
                <Button
                  variant={gridView === '3' ? 'default' : 'ghost'}
                  size="sm"
                  onClick={() => setGridView('3')}
                  className="rounded-none border-x-0"
                >
                  <Baby className="w-4 h-4" />
                </Button>
                <Button
                  variant={gridView === '4' ? 'default' : 'ghost'}
                  size="sm"
                  onClick={() => setGridView('4')}
                  className="rounded-l-none"
                >
                  <Heart className="w-4 h-4" />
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
              <Cross className="w-6 h-6 text-primary-foreground" />
            </div>
            <h3 className="text-elegant text-xl mb-2">Sacred Ceremonies</h3>
            <p className="text-muted-foreground">Traditional candles blessed for baptism and christening ceremonies.</p>
          </div>
          
          <div className="text-center p-6 rounded-2xl bg-card elegant-shadow hover:elegant-shadow-lg transition-all duration-300">
            <div className="w-12 h-12 gradient-accent rounded-full flex items-center justify-center mx-auto mb-4">
              <Gift className="w-6 h-6 text-accent-foreground" />
            </div>
            <h3 className="text-elegant text-xl mb-2">Godparent Gifts</h3>
            <p className="text-muted-foreground">Special candle sets to honor godparents and their sacred commitment.</p>
          </div>
          
          <div className="text-center p-6 rounded-2xl bg-card elegant-shadow hover:elegant-shadow-lg transition-all duration-300">
            <div className="w-12 h-12 gradient-secondary rounded-full flex items-center justify-center mx-auto mb-4">
              <Baby className="w-6 h-6 text-secondary-foreground" />
            </div>
            <h3 className="text-elegant text-xl mb-2">Baby Blessings</h3>
            <p className="text-muted-foreground">Gentle candles designed for blessing and welcoming new life.</p>
          </div>
        </div>

        {/* Results Summary */}
        <div className="flex items-center justify-between mb-8">
          <p className="text-muted-foreground">
            Showing {filteredAndSortedProducts.length} baptism candles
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
            <Cross className="w-16 h-16 text-muted-foreground/50 mx-auto mb-4" />
            <h3 className="text-elegant text-2xl mb-2">No baptism candles found</h3>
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