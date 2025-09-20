import { useState } from "react";
import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { ProductSection } from "./components/ProductSection";
import { AboutSection } from "./components/AboutSection";
import { Footer } from "./components/Footer";
import { Cart } from "./components/Cart";
import { ProductCustomization } from "./components/ProductCustomization";
import { CollectionPage } from "./components/CollectionPage";
import { WeddingCollectionPage } from "./components/WeddingCollectionPage";
import { BaptismCollectionPage } from "./components/BaptismCollectionPage";
import { AboutPage } from "./components/AboutPage";
import { ContactPage } from "./components/ContactPage";
import { toast } from "sonner@2.0.3";

interface Product {
  id: string;
  name: string;
  price: number;
  originalPrice?: number;
  image: string;
  category: "wedding" | "baptism";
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

interface CartItem {
  id: string;
  name: string;
  price: number;
  image: string;
  quantity: number;
  customization?: string;
}

type ViewMode = "home" | "customize" | "collection" | "wedding-collection" | "baptism-collection" | "about" | "contact";

export default function App() {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [currentView, setCurrentView] =
    useState<ViewMode>("home");
  const [selectedProduct, setSelectedProduct] =
    useState<Product | null>(null);

  const handleAddToCart = (product: Product) => {
    const existingItem = cartItems.find(
      (item) => item.id === product.id && !item.customization,
    );

    if (existingItem) {
      setCartItems((items) =>
        items.map((item) =>
          item.id === product.id && !item.customization
            ? { ...item, quantity: item.quantity + 1 }
            : item,
        ),
      );
    } else {
      const newItem: CartItem = {
        id: product.id,
        name: product.name,
        price: product.price,
        image: product.image,
        quantity: 1,
      };
      setCartItems((items) => [...items, newItem]);
    }

    toast.success(`${product.name} added to cart!`);
  };

  const handleAddCustomizedToCart = (
    product: Product,
    customization: CustomizationData,
  ) => {
    // Create a description of the customization
    const customizationParts = [];
    if (customization.brideName && customization.groomName) {
      customizationParts.push(
        `${customization.brideName} & ${customization.groomName}`,
      );
    } else if (customization.brideName) {
      customizationParts.push(
        `For: ${customization.brideName}`,
      );
    }

    if (customization.date) {
      customizationParts.push(customization.date);
    }

    if (customization.venue) {
      customizationParts.push(customization.venue);
    }

    if (customization.additionalText) {
      customizationParts.push(customization.additionalText);
    }

    const customizationString = customizationParts.join(" • ");

    // Create a unique ID for customized products
    const customizedId = `${product.id}-custom-${Date.now()}`;

    const newItem: CartItem = {
      id: customizedId,
      name: `${product.name} (Customized)`,
      price: product.price + 15, // Add customization fee
      image: product.image,
      quantity: 1,
      customization: customizationString,
    };

    setCartItems((items) => [...items, newItem]);
  };

  const handleCustomizeProduct = (product: Product) => {
    setSelectedProduct(product);
    setCurrentView("customize");
  };

  const handleBackToHome = () => {
    setCurrentView("home");
    setSelectedProduct(null);
  };

  const handleExploreCollection = () => {
    setCurrentView("collection");
  };

  const handleExploreWeddingCollection = () => {
    setCurrentView("wedding-collection");
  };

  const handleExploreBaptismCollection = () => {
    setCurrentView("baptism-collection");
  };

  const handleHomeClick = () => {
    setCurrentView("home");
  };

  const handleProductsClick = () => {
    setCurrentView("collection");
  };

  const handleAboutClick = () => {
    setCurrentView("about");
  };

  const handleContactClick = () => {
    setCurrentView("contact");
  };

  const handleUpdateQuantity = (
    id: string,
    quantity: number,
  ) => {
    if (quantity === 0) {
      handleRemoveItem(id);
      return;
    }

    setCartItems((items) =>
      items.map((item) =>
        item.id === id ? { ...item, quantity } : item,
      ),
    );
  };

  const handleRemoveItem = (id: string) => {
    setCartItems((items) =>
      items.filter((item) => item.id !== id),
    );
    toast.success("Item removed from cart");
  };

  const totalItemsInCart = cartItems.reduce(
    (sum, item) => sum + item.quantity,
    0,
  );

  // Show customization view
  if (currentView === "customize" && selectedProduct) {
    return (
      <>
        <Header
          cartItemsCount={totalItemsInCart}
          onCartClick={() => setIsCartOpen(true)}
          onHomeClick={handleHomeClick}
          onProductsClick={handleProductsClick}
          onWeddingClick={handleExploreWeddingCollection}
          onBaptismClick={handleExploreBaptismCollection}
          onAboutClick={handleAboutClick}
          onContactClick={handleContactClick}
        />
        <ProductCustomization
          product={selectedProduct}
          onBack={handleBackToHome}
          onAddToCart={handleAddCustomizedToCart}
        />
        <Cart
          isOpen={isCartOpen}
          onClose={() => setIsCartOpen(false)}
          items={cartItems}
          onUpdateQuantity={handleUpdateQuantity}
          onRemoveItem={handleRemoveItem}
        />
      </>
    );
  }

  // Show collection view
  if (currentView === "collection") {
    return (
      <>
        <Header
          cartItemsCount={totalItemsInCart}
          onCartClick={() => setIsCartOpen(true)}
          onHomeClick={handleHomeClick}
          onProductsClick={handleProductsClick}
          onWeddingClick={handleExploreWeddingCollection}
          onBaptismClick={handleExploreBaptismCollection}
          onAboutClick={handleAboutClick}
          onContactClick={handleContactClick}
        />
        <CollectionPage
          onAddToCart={handleAddToCart}
          onCustomizeProduct={handleCustomizeProduct}
          onBack={handleBackToHome}
        />
        <Cart
          isOpen={isCartOpen}
          onClose={() => setIsCartOpen(false)}
          items={cartItems}
          onUpdateQuantity={handleUpdateQuantity}
          onRemoveItem={handleRemoveItem}
        />
      </>
    );
  }

  // Show wedding collection view
  if (currentView === "wedding-collection") {
    return (
      <>
        <Header
          cartItemsCount={totalItemsInCart}
          onCartClick={() => setIsCartOpen(true)}
          onHomeClick={handleHomeClick}
          onProductsClick={handleProductsClick}
          onWeddingClick={handleExploreWeddingCollection}
          onBaptismClick={handleExploreBaptismCollection}
          onAboutClick={handleAboutClick}
          onContactClick={handleContactClick}
        />
        <WeddingCollectionPage
          onAddToCart={handleAddToCart}
          onCustomizeProduct={handleCustomizeProduct}
          onBack={handleBackToHome}
        />
        <Cart
          isOpen={isCartOpen}
          onClose={() => setIsCartOpen(false)}
          items={cartItems}
          onUpdateQuantity={handleUpdateQuantity}
          onRemoveItem={handleRemoveItem}
        />
      </>
    );
  }

  // Show baptism collection view
  if (currentView === "baptism-collection") {
    return (
      <>
        <Header
          cartItemsCount={totalItemsInCart}
          onCartClick={() => setIsCartOpen(true)}
          onHomeClick={handleHomeClick}
          onProductsClick={handleProductsClick}
          onWeddingClick={handleExploreWeddingCollection}
          onBaptismClick={handleExploreBaptismCollection}
          onAboutClick={handleAboutClick}
          onContactClick={handleContactClick}
        />
        <BaptismCollectionPage
          onAddToCart={handleAddToCart}
          onCustomizeProduct={handleCustomizeProduct}
          onBack={handleBackToHome}
        />
        <Cart
          isOpen={isCartOpen}
          onClose={() => setIsCartOpen(false)}
          items={cartItems}
          onUpdateQuantity={handleUpdateQuantity}
          onRemoveItem={handleRemoveItem}
        />
      </>
    );
  }

  // Show about view
  if (currentView === "about") {
    return (
      <>
        <Header
          cartItemsCount={totalItemsInCart}
          onCartClick={() => setIsCartOpen(true)}
          onHomeClick={handleHomeClick}
          onProductsClick={handleProductsClick}
          onWeddingClick={handleExploreWeddingCollection}
          onBaptismClick={handleExploreBaptismCollection}
          onAboutClick={handleAboutClick}
          onContactClick={handleContactClick}
        />
        <AboutPage onBack={handleBackToHome} />
        <Cart
          isOpen={isCartOpen}
          onClose={() => setIsCartOpen(false)}
          items={cartItems}
          onUpdateQuantity={handleUpdateQuantity}
          onRemoveItem={handleRemoveItem}
        />
      </>
    );
  }

  // Show contact view
  if (currentView === "contact") {
    return (
      <>
        <Header
          cartItemsCount={totalItemsInCart}
          onCartClick={() => setIsCartOpen(true)}
          onHomeClick={handleHomeClick}
          onProductsClick={handleProductsClick}
          onWeddingClick={handleExploreWeddingCollection}
          onBaptismClick={handleExploreBaptismCollection}
          onAboutClick={handleAboutClick}
          onContactClick={handleContactClick}
        />
        <ContactPage onBack={handleBackToHome} />
        <Cart
          isOpen={isCartOpen}
          onClose={() => setIsCartOpen(false)}
          items={cartItems}
          onUpdateQuantity={handleUpdateQuantity}
          onRemoveItem={handleRemoveItem}
        />
      </>
    );
  }

  // Show home view
  return (
    <div className="min-h-screen">
      <Header
        cartItemsCount={totalItemsInCart}
        onCartClick={() => setIsCartOpen(true)}
        onHomeClick={handleHomeClick}
        onProductsClick={handleProductsClick}
        onWeddingClick={handleExploreWeddingCollection}
        onBaptismClick={handleExploreBaptismCollection}
        onAboutClick={handleAboutClick}
        onContactClick={handleContactClick}
      />

      <main>
        <Hero 
          onExploreWeddingCollection={handleExploreWeddingCollection}
          onExploreBaptismCollection={handleExploreBaptismCollection}
        />
        <ProductSection
          onAddToCart={handleAddToCart}
          onCustomizeProduct={handleCustomizeProduct}
          onExploreCollection={handleExploreCollection}
        />
        <AboutSection />
      </main>

      <Footer />

      <Cart
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        items={cartItems}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
      />
    </div>
  );
}