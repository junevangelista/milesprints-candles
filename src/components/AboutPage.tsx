import { Button } from './ui/button';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { ArrowLeft, Heart, Star, Award, Users, Sparkles, Clock, Shield } from 'lucide-react';

interface AboutPageProps {
  onBack: () => void;
}

export function AboutPage({ onBack }: AboutPageProps) {
  return (
    <div className="min-h-screen bg-gradient-to-b from-secondary/30 via-background to-secondary/20">
      {/* Hero Section */}
      <div className="relative bg-gradient-to-br from-primary via-primary/90 to-accent/40 overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_20%,rgba(255,255,255,0.1)_0%,transparent_50%)]"></div>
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
                  <span className="text-primary-foreground/80 text-refined uppercase tracking-wider">About Us</span>
                </div>
              </div>
              
              <div className="space-y-6">
                <h1 className="text-elegant text-4xl lg:text-6xl text-primary-foreground elegant-glow">
                  Crafting Light
                  <span className="block text-primary-foreground/90">For Sacred Moments</span>
                </h1>
                <p className="text-primary-foreground/90 text-lg max-w-2xl leading-relaxed">
                  For over 15 years, LuminousMemories has been creating handcrafted, personalized candles 
                  that illuminate life's most precious celebrations with artisanal precision and heartfelt care.
                </p>
              </div>

              <div className="flex items-center gap-6 pt-6 border-t border-primary-foreground/20">
                <div className="flex items-center gap-2">
                  <Star className="w-5 h-5 text-primary-foreground fill-current" />
                  <span className="text-primary-foreground/90 text-sm">15+ Years</span>
                </div>
                <div className="flex items-center gap-2">
                  <Users className="w-5 h-5 text-primary-foreground" />
                  <span className="text-primary-foreground/90 text-sm">1500+ Happy Families</span>
                </div>
              </div>
            </div>

            <div className="relative">
              <div className="absolute -inset-4 bg-gradient-to-r from-primary-foreground/20 to-accent/20 rounded-3xl blur-xl opacity-50"></div>
              <ImageWithFallback 
                src="https://images.unsplash.com/photo-1732117924212-39bfaec174c9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjYW5kbGUlMjBtYWtpbmclMjBhcnRpc2FuJTIwY3JhZnR8ZW58MXx8fHwxNzU1NjM3OTc3fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                alt="Artisan crafting candles"
                className="relative w-full h-80 lg:h-96 object-cover rounded-3xl elegant-shadow-lg"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Our Story */}
        <div className="grid lg:grid-cols-2 gap-16 items-center mb-20">
          <div className="space-y-6">
            <h2 className="text-elegant text-3xl lg:text-4xl">Our Story</h2>
            <div className="space-y-4 text-muted-foreground leading-relaxed">
              <p>
                What began as a small family tradition of creating special candles for our own wedding 
                has blossomed into a passionate mission to illuminate the most sacred moments in people's lives.
              </p>
              <p>
                Founded in 2009 by Maria and Giuseppe Luminetti, LuminousMemories emerged from their 
                love for traditional craftsmanship and their deep understanding of how light can transform 
                a moment into a memory.
              </p>
              <p>
                Every candle we create is hand-poured with premium soy wax, carefully selected fragrances, 
                and most importantly, genuine care for the celebration it will illuminate.
              </p>
            </div>
          </div>
          
          <div className="relative">
            <ImageWithFallback 
              src="https://images.unsplash.com/photo-1561286804-b862db74fa37?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3ZWRkaW5nJTIwY2FuZGxlcyUyMGVsZWdhbnQlMjB3aGl0ZXxlbnwxfHx8fDE3NTU2Mzc5NzZ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
              alt="Elegant candle workshop"
              className="w-full h-96 object-cover rounded-2xl elegant-shadow-lg"
            />
          </div>
        </div>

        {/* Our Values */}
        <div className="mb-20">
          <div className="text-center mb-12">
            <h2 className="text-elegant text-3xl lg:text-4xl mb-4">Our Values</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              These core principles guide every candle we craft and every celebration we help illuminate.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center p-6 rounded-2xl bg-card elegant-shadow hover:elegant-shadow-lg transition-all duration-300">
              <div className="w-12 h-12 gradient-primary rounded-full flex items-center justify-center mx-auto mb-4">
                <Heart className="w-6 h-6 text-primary-foreground" />
              </div>
              <h3 className="text-elegant text-xl mb-2">Craftsmanship</h3>
              <p className="text-muted-foreground text-sm">Every candle is hand-poured with meticulous attention to detail and traditional techniques.</p>
            </div>
            
            <div className="text-center p-6 rounded-2xl bg-card elegant-shadow hover:elegant-shadow-lg transition-all duration-300">
              <div className="w-12 h-12 gradient-accent rounded-full flex items-center justify-center mx-auto mb-4">
                <Sparkles className="w-6 h-6 text-accent-foreground" />
              </div>
              <h3 className="text-elegant text-xl mb-2">Personalization</h3>
              <p className="text-muted-foreground text-sm">Each piece tells your unique story through custom engravings and bespoke designs.</p>
            </div>
            
            <div className="text-center p-6 rounded-2xl bg-card elegant-shadow hover:elegant-shadow-lg transition-all duration-300">
              <div className="w-12 h-12 gradient-secondary rounded-full flex items-center justify-center mx-auto mb-4">
                <Shield className="w-6 h-6 text-secondary-foreground" />
              </div>
              <h3 className="text-elegant text-xl mb-2">Quality</h3>
              <p className="text-muted-foreground text-sm">Premium materials and rigorous quality control ensure lasting beauty and safety.</p>
            </div>
            
            <div className="text-center p-6 rounded-2xl bg-card elegant-shadow hover:elegant-shadow-lg transition-all duration-300">
              <div className="w-12 h-12 gradient-primary rounded-full flex items-center justify-center mx-auto mb-4">
                <Clock className="w-6 h-6 text-primary-foreground" />
              </div>
              <h3 className="text-elegant text-xl mb-2">Tradition</h3>
              <p className="text-muted-foreground text-sm">Honoring time-tested methods while embracing modern innovations in candle making.</p>
            </div>
          </div>
        </div>

        {/* Team Section */}
        <div className="mb-20">
          <div className="text-center mb-12">
            <h2 className="text-elegant text-3xl lg:text-4xl mb-4">Meet Our Artisans</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              The passionate craftspeople behind every LuminousMemories candle.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="text-center p-6 rounded-2xl bg-card elegant-shadow hover:elegant-shadow-lg transition-all duration-300">
              <div className="w-20 h-20 bg-gradient-primary rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-elegant text-2xl text-primary-foreground">ML</span>
              </div>
              <h3 className="text-elegant text-xl mb-2">Maria Luminetti</h3>
              <p className="text-accent font-medium text-sm mb-2">Co-Founder & Master Artisan</p>
              <p className="text-muted-foreground text-sm">15+ years of experience in traditional candle making and design innovation.</p>
            </div>
            
            <div className="text-center p-6 rounded-2xl bg-card elegant-shadow hover:elegant-shadow-lg transition-all duration-300">
              <div className="w-20 h-20 bg-gradient-accent rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-elegant text-2xl text-accent-foreground">GL</span>
              </div>
              <h3 className="text-elegant text-xl mb-2">Giuseppe Luminetti</h3>
              <p className="text-accent font-medium text-sm mb-2">Co-Founder & Personalization Specialist</p>
              <p className="text-muted-foreground text-sm">Expert in custom engravings and bespoke design consultation.</p>
            </div>
            
            <div className="text-center p-6 rounded-2xl bg-card elegant-shadow hover:elegant-shadow-lg transition-all duration-300">
              <div className="w-20 h-20 bg-gradient-secondary rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-elegant text-2xl text-secondary-foreground">EC</span>
              </div>
              <h3 className="text-elegant text-xl mb-2">Elena Castillo</h3>
              <p className="text-accent font-medium text-sm mb-2">Senior Artisan & Quality Manager</p>
              <p className="text-muted-foreground text-sm">Ensures every candle meets our exacting standards for beauty and safety.</p>
            </div>
          </div>
        </div>

        {/* Awards & Recognition */}
        <div className="text-center bg-secondary/50 rounded-3xl p-12 mb-20">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-elegant text-3xl lg:text-4xl mb-8">Awards & Recognition</h2>
            
            <div className="grid md:grid-cols-3 gap-8">
              <div className="space-y-4">
                <div className="w-16 h-16 gradient-accent rounded-full flex items-center justify-center mx-auto">
                  <Award className="w-8 h-8 text-accent-foreground" />
                </div>
                <h3 className="text-elegant text-lg">Artisan Excellence</h3>
                <p className="text-muted-foreground text-sm">2023 National Craft Guild Award for Outstanding Craftsmanship</p>
              </div>
              
              <div className="space-y-4">
                <div className="w-16 h-16 gradient-primary rounded-full flex items-center justify-center mx-auto">
                  <Star className="w-8 h-8 text-primary-foreground" />
                </div>
                <h3 className="text-elegant text-lg">Customer Choice</h3>
                <p className="text-muted-foreground text-sm">2022 Wedding Industry Award for Best Personalized Products</p>
              </div>
              
              <div className="space-y-4">
                <div className="w-16 h-16 gradient-secondary rounded-full flex items-center justify-center mx-auto">
                  <Heart className="w-8 h-8 text-secondary-foreground" />
                </div>
                <h3 className="text-elegant text-lg">Community Impact</h3>
                <p className="text-muted-foreground text-sm">2021 Local Business Excellence Award for Community Service</p>
              </div>
            </div>
          </div>
        </div>

        {/* Call to Action */}
        <div className="text-center bg-gradient-to-r from-primary/10 to-accent/10 rounded-3xl p-12">
          <h2 className="text-elegant text-3xl mb-4">Ready to Create Your Memory?</h2>
          <p className="text-muted-foreground mb-8 max-w-2xl mx-auto">
            Let us help you illuminate your special moment with a custom candle that tells your unique story.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              size="lg"
              className="gradient-primary hover:scale-105 transform transition-all duration-300"
            >
              <Sparkles className="w-5 h-5 mr-2" />
              Start Customizing
            </Button>
            <Button 
              variant="outline"
              size="lg"
              className="border-primary/30 hover:border-primary/60 hover:bg-primary/5"
            >
              View Our Collection
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}