import { Button } from './ui/button';
import { Card, CardContent } from './ui/card';
import { Heart, Sparkles, Users, Award } from 'lucide-react';

export function AboutSection() {
  const features = [
    {
      icon: <Heart className="w-8 h-8 text-primary" />,
      title: "Made with Love",
      description: "Every candle is handcrafted with care and attention to detail, ensuring each piece is as unique as your special moment."
    },
    {
      icon: <Sparkles className="w-8 h-8 text-primary" />,
      title: "Fully Personalized",
      description: "Custom engravings, colors, and scents to match your ceremony theme and personal preferences perfectly."
    },
    {
      icon: <Users className="w-8 h-8 text-primary" />,
      title: "Family Traditions",
      description: "We help create lasting memories and family heirlooms that will be cherished for generations to come."
    },
    {
      icon: <Award className="w-8 h-8 text-primary" />,
      title: "Premium Quality",
      description: "Using only the finest natural waxes and materials to ensure long-lasting, clean-burning candles."
    }
  ];

  return (
    <section id="about" className="py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
          <div className="space-y-6">
            <h2 className="text-3xl lg:text-4xl font-bold">
              Illuminating Life's Most
              <span className="text-primary block">Sacred Moments</span>
            </h2>
            <p className="text-lg text-muted-foreground">
              For over a decade, we've been crafting personalized candles that add warmth and meaning to weddings, baptisms, and other sacred celebrations. Each candle tells a story - your story.
            </p>
            <p className="text-lg text-muted-foreground">
              Our artisans combine traditional techniques with modern personalization options to create candles that are not just decorative pieces, but meaningful symbols of love, faith, and celebration.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button size="lg">
                Start Your Custom Order
              </Button>
              <Button variant="outline" size="lg">
                See Our Process
              </Button>
            </div>
          </div>

          <div className="relative">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-4">
                <Card className="p-6 text-center">
                  <CardContent className="p-0">
                    <div className="text-2xl font-bold text-primary mb-2">15+</div>
                    <div className="text-sm text-muted-foreground">Years Experience</div>
                  </CardContent>
                </Card>
                <Card className="p-6 text-center">
                  <CardContent className="p-0">
                    <div className="text-2xl font-bold text-primary mb-2">5000+</div>
                    <div className="text-sm text-muted-foreground">Candles Crafted</div>
                  </CardContent>
                </Card>
              </div>
              <div className="space-y-4 mt-8">
                <Card className="p-6 text-center">
                  <CardContent className="p-0">
                    <div className="text-2xl font-bold text-primary mb-2">98%</div>
                    <div className="text-sm text-muted-foreground">Customer Satisfaction</div>
                  </CardContent>
                </Card>
                <Card className="p-6 text-center">
                  <CardContent className="p-0">
                    <div className="text-2xl font-bold text-primary mb-2">24h</div>
                    <div className="text-sm text-muted-foreground">Avg Response Time</div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <Card key={index} className="p-6 text-center hover:shadow-lg transition-shadow">
              <CardContent className="p-0 space-y-4">
                <div className="flex justify-center">{feature.icon}</div>
                <h3 className="font-semibold">{feature.title}</h3>
                <p className="text-sm text-muted-foreground">{feature.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}