import React from 'react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Star, Sparkles, MessageCircle } from 'lucide-react';
import { useCart } from '@/contexts/CartContext';
import { products } from '@/data/products';

const ProductPromotion: React.FC = () => {
  const { addToCart } = useCart();
  
  // Get the featured strawberry product (assuming it's the first featured product)
  const featuredProduct = products.find(p => p.featured && p.name.toLowerCase().includes('strawberry')) || products[0];

  return (
    <section className="py-12 sm:py-16 md:py-20 bg-gradient-to-br from-primary/5 via-background to-accent/10 overflow-hidden">
      <div className="container mx-auto px-4 md:px-8">
        <div className="grid md:grid-cols-2 gap-8 sm:gap-12 items-center max-w-6xl mx-auto relative">
          {/* Product Image Side */}
          <div className="relative order-2 md:order-1 z-20">
            <div className="absolute inset-0 bg-primary/10 rounded-full blur-3xl"></div>
            <div className="relative animate-float transform md:-translate-y-8 md:translate-x-8 md:scale-110">
              <div className="aspect-square bg-gradient-to-br from-primary/20 to-accent/20 rounded-2xl overflow-hidden backdrop-blur-sm shadow-2xl border border-white/20">
                <img 
                  src="/images/Featured Image.png" 
                  alt="Featured Strawberry Syrup"
                  className="w-full h-full object-cover object-center drop-shadow-2xl transform hover:scale-105 transition-transform duration-300"
                />
              </div>
            </div>
            {/* Enhanced Decorative elements */}
            <div className="absolute -top-8 -right-8 w-20 sm:w-24 h-20 sm:h-24 bg-primary/30 rounded-full blur-xl animate-pulse-light"></div>
            <div className="absolute -bottom-8 -left-8 w-32 sm:w-40 h-32 sm:h-40 bg-accent/30 rounded-full blur-2xl animate-pulse-light"></div>
            <div className="absolute top-1/2 -right-12 w-16 h-16 bg-gradient-to-r from-primary/20 to-accent/20 rounded-full blur-lg animate-pulse-light"></div>
          </div>

          {/* Content Side */}
          <div className="space-y-4 sm:space-y-6 order-1 md:order-2 relative z-10 md:pl-8">
            <div className="flex items-center gap-3">
              <Badge className="bg-primary text-primary-foreground px-4 py-1.5 text-sm font-semibold shadow-lg">
                <Sparkles className="w-4 h-4 mr-2 inline" />
                Featured Product
              </Badge>
            </div>

            <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-foreground leading-tight">
              Strawberry <span className="text-primary">Bliss</span> Syrup
            </h2>

            <div className="flex items-center gap-2 justify-center md:justify-start">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-4 sm:w-5 h-4 sm:h-5 fill-primary text-primary" />
              ))}
              <span className="text-muted-foreground ml-2 text-sm sm:text-base">(4.9/5 from 200+ reviews)</span>
            </div>

            <p className="text-base sm:text-lg text-muted-foreground leading-relaxed text-center md:text-left">
              Experience the pure essence of sun-ripened strawberries in every drop. 
              Our premium Strawberry Syrup brings natural sweetness and vibrant flavor 
              to your cocktails, mocktails, and desserts. Crafted with real fruit extracts 
              for an authentic taste that elevates any creation.
            </p>

            <div className="space-y-3 text-center md:text-left">
              <div className="flex items-baseline gap-3 justify-center md:justify-start">
                <span className="text-3xl sm:text-4xl font-bold text-foreground">Ksh 870</span>
                <span className="text-base sm:text-lg text-muted-foreground line-through">Ksh 1,200</span>
                <Badge variant="destructive" className="text-xs sm:text-sm">27% OFF</Badge>
              </div>
              <p className="text-xs sm:text-sm text-muted-foreground">750ml • Premium Quality • Free Shipping</p>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 pt-4">
              <Button 
                onClick={() => addToCart(featuredProduct)}
                size="lg" 
                className="text-base sm:text-lg px-6 sm:px-8 py-4 sm:py-6 shadow-lg hover:shadow-xl transition-all hover:scale-105 w-full sm:w-auto"
              >
                Add to Cart
              </Button>
              <Button 
                onClick={() => {
                  const aboutSection = document.getElementById('about');
                  aboutSection?.scrollIntoView({ behavior: 'smooth' });
                }}
                size="lg" 
                variant="outline" 
                className="text-base sm:text-lg px-6 sm:px-8 py-4 sm:py-6 border-2 w-full sm:w-auto"
              >
                Learn More
              </Button>
            </div>
            
            <div className="flex items-center justify-center md:justify-start gap-2 pt-4 text-sm text-muted-foreground">
              <MessageCircle className="h-4 w-4 text-green-500" />
              <span>Orders completed via WhatsApp for personalized service</span>
            </div>

            <div className="grid grid-cols-3 gap-4 pt-6 border-t border-border">
              <div className="text-center">
                <p className="text-xl sm:text-2xl font-bold text-primary">100%</p>
                <p className="text-xs sm:text-sm text-muted-foreground">Natural</p>
              </div>
              <div className="text-center">
                <p className="text-xl sm:text-2xl font-bold text-primary">0</p>
                <p className="text-xs sm:text-sm text-muted-foreground">Preservatives</p>
              </div>
              <div className="text-center">
                <p className="text-xl sm:text-2xl font-bold text-primary">750ml</p>
                <p className="text-xs sm:text-sm text-muted-foreground">Volume</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProductPromotion;
