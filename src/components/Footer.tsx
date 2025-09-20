import { Button } from './ui/button';
import { Input } from './ui/input';
import { Separator } from './ui/separator';
import { Facebook, Instagram, Mail, Phone, MapPin } from 'lucide-react';

export function Footer() {
  return (
    <footer id="contact" className="bg-primary text-primary-foreground">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Footer Content */}
        <div className="py-16">
          <div className="grid lg:grid-cols-4 md:grid-cols-2 gap-8">
            {/* Company Info */}
            <div className="space-y-4">
              <h3 className="text-xl font-bold">LuminousMemories</h3>
              <p className="text-primary-foreground/80">
                Illuminating life's most sacred moments with personalized candles for weddings, baptisms, and special celebrations.
              </p>
              <div className="flex space-x-4">
                <Button variant="ghost" size="sm" className="w-10 h-10 p-0">
                  <Facebook className="w-5 h-5" />
                </Button>
                <Button variant="ghost" size="sm" className="w-10 h-10 p-0">
                  <Instagram className="w-5 h-5" />
                </Button>
                <Button variant="ghost" size="sm" className="w-10 h-10 p-0">
                  <Mail className="w-5 h-5" />
                </Button>
              </div>
            </div>

            {/* Quick Links */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold">Quick Links</h3>
              <nav className="flex flex-col space-y-2">
                <a href="#home" className="text-primary-foreground/80 hover:text-primary-foreground transition-colors">Home</a>
                <a href="#products" className="text-primary-foreground/80 hover:text-primary-foreground transition-colors">Products</a>
                <a href="#wedding" className="text-primary-foreground/80 hover:text-primary-foreground transition-colors">Wedding Collection</a>
                <a href="#baptism" className="text-primary-foreground/80 hover:text-primary-foreground transition-colors">Baptism Collection</a>
                <a href="#about" className="text-primary-foreground/80 hover:text-primary-foreground transition-colors">About Us</a>
              </nav>
            </div>

            {/* Customer Service */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold">Customer Service</h3>
              <nav className="flex flex-col space-y-2">
                <a href="#" className="text-primary-foreground/80 hover:text-primary-foreground transition-colors">Custom Orders</a>
                <a href="#" className="text-primary-foreground/80 hover:text-primary-foreground transition-colors">Shipping Info</a>
                <a href="#" className="text-primary-foreground/80 hover:text-primary-foreground transition-colors">Returns</a>
                <a href="#" className="text-primary-foreground/80 hover:text-primary-foreground transition-colors">FAQs</a>
                <a href="#" className="text-primary-foreground/80 hover:text-primary-foreground transition-colors">Care Instructions</a>
              </nav>
            </div>

            {/* Contact & Newsletter */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold">Get in Touch</h3>
              <div className="space-y-3 text-sm text-primary-foreground/80">
                <div className="flex items-center gap-2">
                  <Phone className="w-4 h-4" />
                  <span>(555) 123-4567</span>
                </div>
                <div className="flex items-center gap-2">
                  <Mail className="w-4 h-4" />
                  <span>hello@luminousmemories.com</span>
                </div>
                <div className="flex items-start gap-2">
                  <MapPin className="w-4 h-4 mt-0.5" />
                  <span>123 Artisan Way<br />Craft City, CC 12345</span>
                </div>
              </div>

              <div className="space-y-2">
                <h4 className="font-medium">Newsletter</h4>
                <p className="text-sm text-primary-foreground/80">Get updates on new products and special offers</p>
                <div className="flex gap-2">
                  <Input 
                    type="email" 
                    placeholder="Your email"
                    className="bg-white/10 border-white/20 text-primary-foreground placeholder:text-primary-foreground/60"
                  />
                  <Button variant="secondary" size="sm">Subscribe</Button>
                </div>
              </div>
            </div>
          </div>
        </div>

        <Separator className="bg-primary-foreground/20" />

        {/* Bottom Footer */}
        <div className="py-6 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-primary-foreground/80">
            © 2025 LuminousMemories. All rights reserved.
          </p>
          <div className="flex gap-6 text-sm">
            <a href="#" className="text-primary-foreground/80 hover:text-primary-foreground transition-colors">Privacy Policy</a>
            <a href="#" className="text-primary-foreground/80 hover:text-primary-foreground transition-colors">Terms of Service</a>
            <a href="#" className="text-primary-foreground/80 hover:text-primary-foreground transition-colors">Cookie Policy</a>
          </div>
        </div>
      </div>
    </footer>
  );
}