import { Button } from './ui/button';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { Sparkles, Heart, Star } from 'lucide-react';

interface HeroProps {
  onExploreWeddingCollection?: () => void;
  onExploreBaptismCollection?: () => void;
}

export function Hero({ onExploreWeddingCollection, onExploreBaptismCollection }: HeroProps) {
  return (
    <section id="home" className="relative bg-gradient-to-br from-secondary/60 via-background to-secondary/40 overflow-hidden">
      {/* Decorative background elements */}
      <div className="absolute inset-0 bg-[linear-gradient(45deg,transparent_25%,rgba(139,58,58,0.02)_50%,transparent_75%)] bg-[length:60px_60px]"></div>
      <div className="absolute top-1/4 left-1/4 w-72 h-72 bg-primary/5 rounded-full blur-3xl"></div>
      <div className="absolute bottom-1/3 right-1/4 w-96 h-96 bg-accent/10 rounded-full blur-3xl"></div>
      
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 lg:py-32">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div className="space-y-10">
            <div className="space-y-6">
              <div className="flex items-center gap-3 mb-6">
                <div className="flex items-center gap-1">
                  <Star className="w-5 h-5 text-accent fill-current" />
                  <Star className="w-5 h-5 text-accent fill-current" />
                  <Star className="w-5 h-5 text-accent fill-current" />
                  <Star className="w-5 h-5 text-accent fill-current" />
                  <Star className="w-5 h-5 text-accent fill-current" />
                </div>
                <span className="text-muted text-muted-foreground">Trusted by 500+ couples</span>
              </div>
              
              <h1 className="text-elegant text-5xl lg:text-7xl leading-tight">
                Illuminate Your
                <span className="text-primary block mt-2 elegant-glow">Sacred Moments</span>
              </h1>
              
              <p className="lead text-muted-foreground max-w-xl leading-relaxed">
                Handcrafted personalized candles for weddings, baptisms, and life's most precious celebrations. 
                Each candle tells your unique story with artisanal precision and heartfelt care.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-6">
              <Button 
                size="lg" 
                onClick={onExploreWeddingCollection}
                className="px-8 py-6 text-lg elegant-shadow hover:elegant-shadow-lg gradient-primary hover:scale-105 transform transition-all duration-300"
              >
                <Sparkles className="w-5 h-5 mr-2" />
                Explore Wedding Collection
              </Button>
              <Button 
                variant="outline" 
                size="lg" 
                onClick={onExploreBaptismCollection}
                className="px-8 py-6 text-lg elegant-shadow hover:elegant-shadow-lg border-primary/30 hover:border-primary/60 hover:bg-primary/5 transform hover:scale-105 transition-all duration-300"
              >
                <Heart className="w-5 h-5 mr-2" />
                Baptism Blessings
              </Button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 pt-12 border-t elegant-border">
              <div className="text-center group">
                <div className="text-3xl text-elegant text-primary mb-2 group-hover:elegant-glow transition-all">500+</div>
                <div className="text-sm font-medium text-muted-foreground uppercase tracking-wide">Happy Couples</div>
              </div>
              <div className="text-center group">
                <div className="text-3xl text-elegant text-primary mb-2 group-hover:elegant-glow transition-all">1000+</div>
                <div className="text-sm font-medium text-muted-foreground uppercase tracking-wide">Sacred Ceremonies</div>
              </div>
              <div className="text-center group">
                <div className="text-3xl text-elegant text-primary mb-2 group-hover:elegant-glow transition-all">100%</div>
                <div className="text-sm font-medium text-muted-foreground uppercase tracking-wide">Personalized</div>
              </div>
            </div>
          </div>

          <div className="relative lg:pl-8">
            <div className="relative z-10 group">
              <div className="absolute -inset-4 bg-gradient-to-r from-primary/20 to-accent/20 rounded-3xl blur-xl opacity-0 group-hover:opacity-100 transition-all duration-500"></div>
              <ImageWithFallback 
                src="https://images.unsplash.com/photo-1561286804-b862db74fa37?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3ZWRkaW5nJTIwY2FuZGxlcyUyMGVsZWdhbnQlMjB3aGl0ZXxlbnwxfHx8fDE3NTU2Mzc5NzZ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                alt="Elegant wedding candles"
                className="relative w-full h-[600px] object-cover rounded-3xl elegant-shadow-lg group-hover:elegant-shadow-lg group-hover:scale-[1.02] transition-all duration-500"
              />
              
              {/* Floating testimonial card */}
              <div className="absolute bottom-8 left-8 right-8 backdrop-elegant rounded-2xl p-6 elegant-shadow transform hover:scale-105 transition-all duration-300">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-10 h-10 bg-gradient-primary rounded-full flex items-center justify-center">
                    <Heart className="w-5 h-5 text-primary-foreground" />
                  </div>
                  <div>
                    <p className="font-semibold text-sm">Sarah & Michael</p>
                    <p className="text-xs text-muted-foreground">Wedding 2024</p>
                  </div>
                </div>
                <p className="text-sm text-foreground italic">
                  "The most beautiful candles for our special day. Absolutely perfect!"
                </p>
                <div className="flex gap-1 mt-2">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-3 h-3 text-accent fill-current" />
                  ))}
                </div>
              </div>
            </div>
            
            {/* Decorative elements */}
            <div className="absolute -top-8 -left-8 w-32 h-32 bg-primary/10 rounded-full blur-2xl animate-pulse"></div>
            <div className="absolute -bottom-8 -right-8 w-40 h-40 bg-accent/15 rounded-full blur-2xl animate-pulse delay-1000"></div>
          </div>
        </div>
      </div>
    </section>
  );
}