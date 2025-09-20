import { useState } from 'react';
import { Button } from './ui/button';
import { ShoppingCart, Menu, X, Search } from 'lucide-react';
import { Input } from './ui/input';

interface HeaderProps {
  cartItemsCount: number;
  onCartClick: () => void;
  onHomeClick?: () => void;
  onProductsClick?: () => void;
  onWeddingClick?: () => void;
  onBaptismClick?: () => void;
  onAboutClick?: () => void;
  onContactClick?: () => void;
}

export function Header({ 
  cartItemsCount, 
  onCartClick, 
  onHomeClick,
  onProductsClick,
  onWeddingClick,
  onBaptismClick,
  onAboutClick,
  onContactClick 
}: HeaderProps) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <header className="bg-background/95 backdrop-elegant border-b elegant-border sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <div className="flex-shrink-0">
            <h1 className="text-elegant text-3xl text-primary">
              LuminousMemories
            </h1>
            <p className="text-xs text-muted-foreground tracking-wider uppercase mt-1">
              Sacred Candle Artisans
            </p>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <button 
              onClick={onHomeClick}
              className="text-refined text-foreground hover:text-primary transition-colors relative group"
            >
              Home
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary transition-all duration-300 group-hover:w-full"></span>
            </button>
            <button 
              onClick={onProductsClick}
              className="text-refined text-foreground hover:text-primary transition-colors relative group"
            >
              Products
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary transition-all duration-300 group-hover:w-full"></span>
            </button>
            <button 
              onClick={onWeddingClick}
              className="text-refined text-foreground hover:text-primary transition-colors relative group"
            >
              Weddings
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary transition-all duration-300 group-hover:w-full"></span>
            </button>
            <button 
              onClick={onBaptismClick}
              className="text-refined text-foreground hover:text-primary transition-colors relative group"
            >
              Baptisms
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary transition-all duration-300 group-hover:w-full"></span>
            </button>
            <button 
              onClick={onAboutClick}
              className="text-refined text-foreground hover:text-primary transition-colors relative group"
            >
              About
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary transition-all duration-300 group-hover:w-full"></span>
            </button>
            <button 
              onClick={onContactClick}
              className="text-refined text-foreground hover:text-primary transition-colors relative group"
            >
              Contact
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary transition-all duration-300 group-hover:w-full"></span>
            </button>
          </nav>

          {/* Search and Cart */}
          <div className="flex items-center space-x-4">
            {/* Search */}
            <div className="hidden sm:flex relative">
              <Input
                type="text"
                placeholder="Search our collection..."
                className="pl-10 w-72 bg-secondary/50 border-border/50 focus:border-primary/50 focus:bg-background transition-all"
              />
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
            </div>

            {/* Cart Button */}
            <Button 
              variant="outline" 
              size="sm" 
              onClick={onCartClick}
              className="relative elegant-shadow hover:elegant-shadow-lg border-primary/20 hover:border-primary/40 hover:bg-primary/5"
            >
              <ShoppingCart className="w-5 h-5" />
              {cartItemsCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-accent text-accent-foreground rounded-full w-5 h-5 text-xs flex items-center justify-center warm-shadow">
                  {cartItemsCount}
                </span>
              )}
            </Button>

            {/* Mobile Menu Button */}
            <Button
              variant="ghost"
              size="sm"
              className="md:hidden hover:bg-primary/10"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </Button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMobileMenuOpen && (
          <div className="md:hidden border-t elegant-border bg-secondary/30 backdrop-elegant">
            <nav className="py-6 space-y-4">
              <button 
                onClick={() => { onHomeClick?.(); setIsMobileMenuOpen(false); }}
                className="block w-full text-left py-3 px-4 text-refined text-foreground hover:text-primary hover:bg-primary/5 rounded-lg transition-all"
              >
                Home
              </button>
              <button 
                onClick={() => { onProductsClick?.(); setIsMobileMenuOpen(false); }}
                className="block w-full text-left py-3 px-4 text-refined text-foreground hover:text-primary hover:bg-primary/5 rounded-lg transition-all"
              >
                Products
              </button>
              <button 
                onClick={() => { onWeddingClick?.(); setIsMobileMenuOpen(false); }}
                className="block w-full text-left py-3 px-4 text-refined text-foreground hover:text-primary hover:bg-primary/5 rounded-lg transition-all"
              >
                Weddings
              </button>
              <button 
                onClick={() => { onBaptismClick?.(); setIsMobileMenuOpen(false); }}
                className="block w-full text-left py-3 px-4 text-refined text-foreground hover:text-primary hover:bg-primary/5 rounded-lg transition-all"
              >
                Baptisms
              </button>
              <button 
                onClick={() => { onAboutClick?.(); setIsMobileMenuOpen(false); }}
                className="block w-full text-left py-3 px-4 text-refined text-foreground hover:text-primary hover:bg-primary/5 rounded-lg transition-all"
              >
                About
              </button>
              <button 
                onClick={() => { onContactClick?.(); setIsMobileMenuOpen(false); }}
                className="block w-full text-left py-3 px-4 text-refined text-foreground hover:text-primary hover:bg-primary/5 rounded-lg transition-all"
              >
                Contact
              </button>
              <div className="pt-4 px-4 sm:hidden">
                <Input
                  type="text"
                  placeholder="Search our collection..."
                  className="w-full bg-background border-border/50 focus:border-primary/50"
                />
              </div>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}