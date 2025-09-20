import { useState } from 'react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Separator } from './ui/separator';
import { ArrowLeft, ShoppingCart } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { toast } from 'sonner@2.0.3';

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

interface CustomizationData {
  brideName: string;
  groomName: string;
  venue: string;
  date: string;
  additionalText: string;
}

interface ProductCustomizationProps {
  product: Product;
  onBack: () => void;
  onAddToCart: (product: Product, customization: CustomizationData) => void;
}

export function ProductCustomization({ product, onBack, onAddToCart }: ProductCustomizationProps) {
  const [customization, setCustomization] = useState<CustomizationData>({
    brideName: '',
    groomName: '',
    venue: '',
    date: '',
    additionalText: ''
  });

  const handleInputChange = (field: keyof CustomizationData, value: string) => {
    setCustomization(prev => ({ ...prev, [field]: value }));
  };

  const handleAddToCart = () => {
    const hasCustomization = Object.values(customization).some(value => value.trim() !== '');
    
    if (hasCustomization) {
      onAddToCart(product, customization);
      toast.success(`Customized ${product.name} added to cart!`);
      onBack();
    } else {
      toast.error('Please add some customization details before adding to cart.');
    }
  };

  const getPreviewText = () => {
    const parts = [];
    if (customization.brideName && customization.groomName) {
      parts.push(`${customization.brideName} & ${customization.groomName}`);
    } else if (customization.brideName) {
      parts.push(customization.brideName);
    } else if (customization.groomName) {
      parts.push(customization.groomName);
    }
    
    if (customization.date) {
      parts.push(customization.date);
    }
    
    if (customization.venue) {
      parts.push(customization.venue);
    }
    
    if (customization.additionalText) {
      parts.push(customization.additionalText);
    }
    
    return parts;
  };

  const previewTextLines = getPreviewText();

  return (
    <div className="min-h-screen bg-secondary/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Back Button */}
        <Button variant="ghost" onClick={onBack} className="mb-6">
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Products
        </Button>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Product Preview */}
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Preview</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="relative">
                  <ImageWithFallback 
                    src={product.image}
                    alt={product.name}
                    className="w-full h-96 object-cover rounded-lg"
                  />
                  
                  {/* Text Overlay */}
                  {previewTextLines.length > 0 && (
                    <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/20 rounded-lg">
                      <div className="bg-white/95 backdrop-blur-sm rounded-lg p-6 shadow-lg max-w-xs text-center">
                        {previewTextLines.map((line, index) => (
                          <div 
                            key={index}
                            className={`${
                              index === 0 ? 'text-lg font-semibold text-primary mb-2' : 
                              'text-sm text-muted-foreground mb-1'
                            }`}
                          >
                            {line}
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                {previewTextLines.length === 0 && (
                  <div className="mt-4 text-center text-muted-foreground">
                    <p>Enter your customization details to see a preview</p>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Product Info */}
            <Card>
              <CardContent className="p-6">
                <div className="space-y-4">
                  <div>
                    <h1 className="text-2xl font-bold">{product.name}</h1>
                    <p className="text-muted-foreground mt-1">{product.description}</p>
                  </div>
                  
                  <div className="flex items-center gap-3">
                    <span className="text-2xl font-bold text-primary">${product.price}</span>
                    {product.originalPrice && (
                      <span className="text-lg text-muted-foreground line-through">
                        ${product.originalPrice}
                      </span>
                    )}
                  </div>

                  <div className="text-sm text-muted-foreground">
                    ✨ Fully customizable with your personal details<br />
                    🕯️ Premium quality wax and materials<br />
                    📦 Ships in 5-7 business days<br />
                    💝 Perfect for {product.category === 'wedding' ? 'weddings' : 'baptisms'} and special occasions
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Customization Form */}
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Customize Your Candle</CardTitle>
                <p className="text-sm text-muted-foreground">
                  Add your personal details to create a unique, meaningful candle
                </p>
              </CardHeader>
              <CardContent className="space-y-6">
                {product.category === 'wedding' ? (
                  <>
                    {/* Wedding Fields */}
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="bride">Bride's Name</Label>
                        <Input
                          id="bride"
                          value={customization.brideName}
                          onChange={(e) => handleInputChange('brideName', e.target.value)}
                          placeholder="Enter bride's name"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="groom">Groom's Name</Label>
                        <Input
                          id="groom"
                          value={customization.groomName}
                          onChange={(e) => handleInputChange('groomName', e.target.value)}
                          placeholder="Enter groom's name"
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="venue">Wedding Venue</Label>
                      <Input
                        id="venue"
                        value={customization.venue}
                        onChange={(e) => handleInputChange('venue', e.target.value)}
                        placeholder="Enter wedding venue"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="date">Wedding Date</Label>
                      <Input
                        id="date"
                        type="date"
                        value={customization.date}
                        onChange={(e) => handleInputChange('date', e.target.value)}
                      />
                    </div>
                  </>
                ) : (
                  <>
                    {/* Baptism Fields */}
                    <div className="space-y-2">
                      <Label htmlFor="childName">Child's Name</Label>
                      <Input
                        id="childName"
                        value={customization.brideName} // Reusing brideName field for child's name
                        onChange={(e) => handleInputChange('brideName', e.target.value)}
                        placeholder="Enter child's name"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="parents">Parents' Names (Optional)</Label>
                      <Input
                        id="parents"
                        value={customization.groomName} // Reusing groomName field for parents
                        onChange={(e) => handleInputChange('groomName', e.target.value)}
                        placeholder="Enter parents' names"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="church">Church/Venue</Label>
                      <Input
                        id="church"
                        value={customization.venue}
                        onChange={(e) => handleInputChange('venue', e.target.value)}
                        placeholder="Enter church or venue name"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="baptismDate">Baptism Date</Label>
                      <Input
                        id="baptismDate"
                        type="date"
                        value={customization.date}
                        onChange={(e) => handleInputChange('date', e.target.value)}
                      />
                    </div>
                  </>
                )}

                <div className="space-y-2">
                  <Label htmlFor="additional">Additional Text (Optional)</Label>
                  <Input
                    id="additional"
                    value={customization.additionalText}
                    onChange={(e) => handleInputChange('additionalText', e.target.value)}
                    placeholder="Any additional message or quote"
                  />
                </div>

                <Separator />

                <div className="space-y-4">
                  <div className="text-sm text-muted-foreground">
                    <p className="font-medium mb-2">Customization Options:</p>
                    <ul className="list-disc list-inside space-y-1">
                      <li>Text will be elegantly engraved or printed</li>
                      <li>Multiple font styles available</li>
                      <li>Gold or silver text options</li>
                      <li>Review before final production</li>
                    </ul>
                  </div>

                  <div className="flex flex-col gap-3">
                    <Button 
                      onClick={handleAddToCart}
                      className="w-full"
                      size="lg"
                      disabled={previewTextLines.length === 0}
                    >
                      <ShoppingCart className="w-5 h-5 mr-2" />
                      Add Custom Candle to Cart - ${product.price}
                    </Button>
                    
                    <Button 
                      variant="outline" 
                      onClick={onBack}
                      className="w-full"
                    >
                      Continue Shopping
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}