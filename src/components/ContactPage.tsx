import { useState } from 'react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { ArrowLeft, MapPin, Phone, Mail, Clock, Star, Send } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { toast } from 'sonner@2.0.3';

interface ContactPageProps {
  onBack: () => void;
}

export function ContactPage({ onBack }: ContactPageProps) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    eventType: '',
    message: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Mock form submission
    toast.success('Thank you! We\'ll contact you within 24 hours.');
    setFormData({
      name: '',
      email: '',
      phone: '',
      eventType: '',
      message: ''
    });
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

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
                  <Mail className="w-6 h-6 text-primary-foreground" />
                  <span className="text-primary-foreground/80 text-refined uppercase tracking-wider">Get in Touch</span>
                </div>
              </div>
              
              <div className="space-y-6">
                <h1 className="text-elegant text-4xl lg:text-6xl text-primary-foreground elegant-glow">
                  Let's Create
                  <span className="block text-primary-foreground/90">Something Sacred</span>
                </h1>
                <p className="text-primary-foreground/90 text-lg max-w-2xl leading-relaxed">
                  Ready to illuminate your special moment? We're here to help you create the perfect 
                  personalized candles for your wedding, baptism, or celebration.
                </p>
              </div>

              <div className="flex items-center gap-6 pt-6 border-t border-primary-foreground/20">
                <div className="flex items-center gap-2">
                  <Star className="w-5 h-5 text-primary-foreground fill-current" />
                  <span className="text-primary-foreground/90 text-sm">Free Consultation</span>
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="w-5 h-5 text-primary-foreground" />
                  <span className="text-primary-foreground/90 text-sm">24hr Response</span>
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

      {/* Contact Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid lg:grid-cols-3 gap-12">
          
          {/* Contact Information */}
          <div className="lg:col-span-1 space-y-8">
            <div>
              <h2 className="text-elegant text-3xl mb-6">Contact Information</h2>
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 gradient-primary rounded-full flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-6 h-6 text-primary-foreground" />
                  </div>
                  <div>
                    <h3 className="text-refined mb-2">Our Studio</h3>
                    <p className="text-muted-foreground leading-relaxed">
                      123 Artisan Way<br />
                      Sacred Arts District<br />
                      New York, NY 10001
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 gradient-accent rounded-full flex items-center justify-center flex-shrink-0">
                    <Phone className="w-6 h-6 text-accent-foreground" />
                  </div>
                  <div>
                    <h3 className="text-refined mb-2">Phone & Whatsapp</h3>
                    <p className="text-muted-foreground">
                      +1 (555) 123-4567<br />
                      <span className="text-sm">Mon-Fri: 9AM-6PM EST</span>
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 gradient-secondary rounded-full flex items-center justify-center flex-shrink-0">
                    <Mail className="w-6 h-6 text-secondary-foreground" />
                  </div>
                  <div>
                    <h3 className="text-refined mb-2">Email</h3>
                    <p className="text-muted-foreground">
                      hello@luminousmemories.com<br />
                      custom@luminousmemories.com
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-gradient-to-r from-primary/20 to-accent/20 rounded-full flex items-center justify-center flex-shrink-0">
                    <Clock className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="text-refined mb-2">Studio Hours</h3>
                    <p className="text-muted-foreground text-sm leading-relaxed">
                      Monday - Friday: 9:00 AM - 6:00 PM<br />
                      Saturday: 10:00 AM - 4:00 PM<br />
                      Sunday: By appointment only<br />
                      <span className="text-primary">Consultations available by appointment</span>
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Why Choose Us */}
            <Card className="elegant-shadow">
              <CardHeader>
                <CardTitle className="text-elegant text-xl">Why Choose Us?</CardTitle>
                <CardDescription>What makes us different</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center gap-3">
                  <Star className="w-5 h-5 text-accent fill-current" />
                  <span className="text-sm">100% Handcrafted Quality</span>
                </div>
                <div className="flex items-center gap-3">
                  <Star className="w-5 h-5 text-accent fill-current" />
                  <span className="text-sm">Custom Personalization</span>
                </div>
                <div className="flex items-center gap-3">
                  <Star className="w-5 h-5 text-accent fill-current" />
                  <span className="text-sm">Fast Delivery Available</span>
                </div>
                <div className="flex items-center gap-3">
                  <Star className="w-5 h-5 text-accent fill-current" />
                  <span className="text-sm">500+ Happy Customers</span>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-2">
            <Card className="elegant-shadow-lg">
              <CardHeader>
                <CardTitle className="text-elegant text-2xl">Send us a Message</CardTitle>
                <CardDescription>
                  Tell us about your event and we'll help you create the perfect candles
                </CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label htmlFor="name" className="text-refined text-sm">Full Name *</label>
                      <Input
                        id="name"
                        name="name"
                        type="text"
                        required
                        value={formData.name}
                        onChange={handleInputChange}
                        className="bg-input-background border-border/50 focus:border-primary/50"
                        placeholder="Your full name"
                      />
                    </div>
                    <div className="space-y-2">
                      <label htmlFor="email" className="text-refined text-sm">Email Address *</label>
                      <Input
                        id="email"
                        name="email"
                        type="email"
                        required
                        value={formData.email}
                        onChange={handleInputChange}
                        className="bg-input-background border-border/50 focus:border-primary/50"
                        placeholder="your@email.com"
                      />
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label htmlFor="phone" className="text-refined text-sm">Phone Number</label>
                      <Input
                        id="phone"
                        name="phone"
                        type="tel"
                        value={formData.phone}
                        onChange={handleInputChange}
                        className="bg-input-background border-border/50 focus:border-primary/50"
                        placeholder="(555) 123-4567"
                      />
                    </div>
                    <div className="space-y-2">
                      <label htmlFor="eventType" className="text-refined text-sm">Event Type</label>
                      <Input
                        id="eventType"
                        name="eventType"
                        type="text"
                        value={formData.eventType}
                        onChange={handleInputChange}
                        className="bg-input-background border-border/50 focus:border-primary/50"
                        placeholder="Wedding, Baptism, Anniversary..."
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label htmlFor="message" className="text-refined text-sm">Message *</label>
                    <Textarea
                      id="message"
                      name="message"
                      required
                      value={formData.message}
                      onChange={handleInputChange}
                      rows={6}
                      className="bg-input-background border-border/50 focus:border-primary/50 resize-none"
                      placeholder="Tell us about your event, desired customization, timeline, and any special requirements..."
                    />
                  </div>

                  <div className="flex flex-col sm:flex-row gap-4 pt-4">
                    <Button 
                      type="submit" 
                      size="lg"
                      className="flex-1 px-8 py-6 text-lg elegant-shadow hover:elegant-shadow-lg gradient-primary hover:scale-105 transform transition-all duration-300"
                    >
                      <Send className="w-5 h-5 mr-2" />
                      Send Message
                    </Button>
                    <Button 
                      type="button" 
                      variant="outline" 
                      size="lg"
                      className="flex-1 px-8 py-6 text-lg elegant-shadow hover:elegant-shadow-lg border-primary/30 hover:border-primary/60 hover:bg-primary/5"
                    >
                      <Phone className="w-5 h-5 mr-2" />
                      Call Instead
                    </Button>
                  </div>
                </form>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* FAQ Section */}
        <div className="mt-16 pt-16 border-t elegant-border">
          <div className="text-center mb-12">
            <h2 className="text-elegant text-3xl lg:text-4xl mb-4">Frequently Asked Questions</h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Quick answers to common questions about our personalized candles
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <div className="space-y-6">
              <div>
                <h3 className="text-refined text-lg mb-2">How long does customization take?</h3>
                <p className="text-muted-foreground">Most custom orders are completed within 2-3 weeks. Rush orders (1 week) are available for an additional fee.</p>
              </div>
              <div>
                <h3 className="text-refined text-lg mb-2">What customization options do you offer?</h3>
                <p className="text-muted-foreground">Names, dates, venues, special messages, custom colors, and unique designs. We can work with your specific requests.</p>
              </div>
              <div>
                <h3 className="text-refined text-lg mb-2">Do you ship nationwide?</h3>
                <p className="text-muted-foreground">Yes! We carefully package and ship to all 50 states. Local delivery is available in the NYC area.</p>
              </div>
            </div>
            <div className="space-y-6">
              <div>
                <h3 className="text-refined text-lg mb-2">What's your minimum order quantity?</h3>
                <p className="text-muted-foreground">No minimum! Whether you need one special candle or 100 wedding favors, we're happy to help.</p>
              </div>
              <div>
                <h3 className="text-refined text-lg mb-2">Can I see a sample before ordering?</h3>
                <p className="text-muted-foreground">Yes, we offer sample candles for large orders. Contact us to discuss your specific needs.</p>
              </div>
              <div>
                <h3 className="text-refined text-lg mb-2">What if I'm not satisfied?</h3>
                <p className="text-muted-foreground">Your satisfaction is guaranteed. We'll work with you to make it right or provide a full refund.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}