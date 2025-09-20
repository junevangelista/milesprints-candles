import { useState, useMemo } from 'react';
import { ProductCard } from './ProductCard';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Badge } from './ui/badge';
import { ArrowLeft, Search, Filter, Grid, LayoutGrid, Heart, Crown, Sparkles } from 'lucide-react';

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

interface CollectionPageProps {
  onAddToCart: (product: Product) => void;
  onCustomizeProduct?: (product: Product) => void;
  onBack: () => void;
}

export function CollectionPage({ onAddToCart, onCustomizeProduct, onBack }: CollectionPageProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<'all' | 'wedding' | 'baptism'>('all');
  const [sortBy, setSortBy] = useState<'name' | 'price-low' | 'price-high' | 'newest'>('newest');
  const [gridView, setGridView] = useState<'2' | '3' | '4'>('3');

  // Expanded products collection
  const allProducts: Product[] = [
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
      id: '8',
      name: 'First Communion Candle',
      price: 39.99,
      image: 'https://images.unsplash.com/photo-1657049017353-7603c5f1fea5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiYXB0aXNtJTIwY2FuZGxlcyUyMHJlbGlnaW91cyUyMGNlcmVtb255fGVufDF8fHx8MTc1NTYzNzk3N3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      category: 'baptism',
      description: 'Pure white communion candle with gold cross detailing.',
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
      id: '10',
      name: 'Baby Blessing Candle',
      price: 55.99,
      image: 'https://images.unsplash.com/photo-1657049017353-7603c5f1fea5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiYXB0aXNtJTIwY2FuZGxlcyUyMHJlbGlnaW91cyUyMGNlcmVtb255fGVufDF8fHx8MTc1NTYzNzk3N3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      category: 'baptism',
      description: 'Gentle pastel candle perfect for baby blessing ceremonies.',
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
      id: '12',
      name: 'Confirmation Candle Set',
      price: 85.99,
      image: 'https://images.unsplash.com/photo-1732117924212-39bfaec174c9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjYW5kbGUlMjBtYWtpbmclMjBhcnRpc2FuJTIwY3JhZnR8ZW58MXx8fHwxNzU1NjM3OTc3fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      category: 'baptism',
      description: 'Elegant confirmation candle set with religious symbolism.',
      customizable: true
    }
  ];

  const filteredAndSortedProducts = useMemo(() => {
    let filtered = allProducts;

    // Apply search filter
    if (searchQuery) {
      filtered = filtered.filter(product =>
        product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        product.description.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    // Apply category filter
    if (selectedCategory !== 'all') {
      filtered = filtered.filter(product => product.category === selectedCategory);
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
  }, [searchQuery, selectedCategory, sortBy]);

  const gridCols = {
    '2': 'md:grid-cols-2',
    '3': 'md:grid-cols-2 lg:grid-cols-3',
    '4': 'md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4'
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-secondary/30 via-background to-secondary/20">
      {/* Header Section */}
      <div className="bg-gradient-to-r from-primary via-primary to-accent/20 relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,0.1)_0%,transparent_50%)]"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="flex items-center gap-4 mb-8">
            <Button 
              variant="ghost" 
              onClick={onBack}
              className="text-primary-foreground hover:bg-white/10 p-2"
            >
              <ArrowLeft className="w-5 h-5" />
            </Button>
            <div className="flex items-center gap-2">
              <Crown className="w-6 h-6 text-primary-foreground" />
              <span className="text-primary-foreground/80 text-refined uppercase tracking-wider">Premium Collection</span>
            </div>
          </div>
          
          <h1 className="text-elegant text-4xl lg:text-5xl text-primary-foreground mb-4 elegant-glow">
            Complete Candle Collection
          </h1>
          <p className="text-primary-foreground/90 text-lg max-w-2xl leading-relaxed">
            Discover all our handcrafted candles for weddings, baptisms, and special occasions. 
            Each piece is lovingly created to illuminate your most cherished moments.
          </p>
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
                  placeholder="Search candles..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10"
                />
              </div>
              
              <Select value={selectedCategory} onValueChange={(value: any) => setSelectedCategory(value)}>
                <SelectTrigger className="w-full sm:w-48">
                  <Filter className="w-4 h-4 mr-2" />
                  <SelectValue placeholder="Category" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Categories</SelectItem>
                  <SelectItem value="wedding">Wedding</SelectItem>
                  <SelectItem value="baptism">Baptism</SelectItem>
                </SelectContent>
              </Select>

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
                  <Grid className="w-4 h-4" />
                </Button>
                <Button
                  variant={gridView === '3' ? 'default' : 'ghost'}
                  size="sm"
                  onClick={() => setGridView('3')}
                  className="rounded-none border-x-0"
                >
                  <LayoutGrid className="w-4 h-4" />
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
          <div className="flex items-center gap-2 mt-4">
            {searchQuery && (
              <Badge variant="secondary" className="flex items-center gap-1">
                Search: "{searchQuery}"
                <button 
                  onClick={() => setSearchQuery('')}
                  className="ml-1 hover:text-destructive"
                >
                  ×
                </button>
              </Badge>
            )}
            {selectedCategory !== 'all' && (
              <Badge variant="secondary" className="flex items-center gap-1">
                {selectedCategory === 'wedding' ? '💒 Wedding' : '🕊️ Baptism'}
                <button 
                  onClick={() => setSelectedCategory('all')}
                  className="ml-1 hover:text-destructive"
                >
                  ×
                </button>
              </Badge>
            )}
          </div>
        </div>
      </div>

      {/* Products Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Results Summary */}
        <div className="flex items-center justify-between mb-8">
          <p className="text-muted-foreground">
            Showing {filteredAndSortedProducts.length} of {allProducts.length} products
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
            <h3 className="text-elegant text-2xl mb-2">No products found</h3>
            <p className="text-muted-foreground mb-6">
              Try adjusting your search or filter criteria
            </p>
            <Button 
              variant="outline" 
              onClick={() => {
                setSearchQuery('');
                setSelectedCategory('all');
              }}
            >
              Clear all filters
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}