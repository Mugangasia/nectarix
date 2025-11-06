import React from 'react';
import { Button } from '@/components/ui/button';
import { ArrowRight, Star, Gift } from 'lucide-react';

const CallToAction: React.FC = () => {
  return (
    <section className="py-12 sm:py-16 md:py-20 relative overflow-hidden min-h-[500px] sm:min-h-[600px] flex items-center">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img 
          src="/images/CTA.png" 
          alt="Premium Syrup Collection Background"
          className="w-full h-full object-cover"
        />
        {/* Overlay for opacity effect */}
        <div className="absolute inset-0 bg-black/40"></div>
        <div className="absolute inset-0 bg-gradient-to-r from-primary/20 via-black/30 to-accent/20"></div>
      </div>
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          <div className="space-y-4 sm:space-y-6">
            <div className="flex items-center justify-center gap-2">
              <Gift className="w-5 sm:w-6 h-5 sm:h-6 text-white" />
              <span className="text-white font-semibold uppercase tracking-wider text-xs sm:text-sm bg-primary/20 backdrop-blur-sm px-3 sm:px-4 py-1.5 sm:py-2 rounded-full">
                Special Offer
              </span>
            </div>
            
            <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight drop-shadow-lg px-4">
              Transform Your <span className="text-primary">Beverages</span> Today
            </h2>
            
            <p className="text-base sm:text-lg md:text-xl text-white/90 leading-relaxed max-w-3xl mx-auto drop-shadow-md px-4">
              Join thousands of satisfied customers who have elevated their drink experience with our premium syrups. 
              Get started with our exclusive starter pack and discover the magic of professional-grade flavors.
            </p>
            
            <div className="flex flex-col sm:flex-row items-center justify-center gap-2 sm:gap-4 py-4">
              <div className="flex items-center gap-1">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 sm:w-5 h-4 sm:h-5 fill-primary text-primary" />
                ))}
              </div>
              <span className="text-white/80 text-sm sm:text-base">Rated 4.9/5 by 500+ customers</span>
            </div>
            
            <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-lg p-4 sm:p-6 space-y-3 max-w-2xl mx-auto">
              <h3 className="font-bold text-base sm:text-lg text-white">Limited Time Offer:</h3>
              <ul className="space-y-2 text-white/90 text-sm sm:text-base">
                <li className="flex items-center justify-center gap-2">
                  <span className="w-2 h-2 bg-primary rounded-full flex-shrink-0"></span>
                  Free shipping on orders over Ksh 12,000
                </li>
                <li className="flex items-center justify-center gap-2">
                  <span className="w-2 h-2 bg-primary rounded-full flex-shrink-0"></span>
                  30% off your first purchase
                </li>
                <li className="flex items-center justify-center gap-2">
                  <span className="w-2 h-2 bg-primary rounded-full flex-shrink-0"></span>
                  Complimentary recipe booklet included
                </li>
              </ul>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 pt-4 justify-center px-4">
              <Button 
                onClick={() => {
                  const productsSection = document.getElementById('products');
                  productsSection?.scrollIntoView({ behavior: 'smooth' });
                }}
                size="lg" 
                className="text-base sm:text-lg px-6 sm:px-8 py-4 sm:py-6 bg-primary hover:bg-primary/90 text-white shadow-2xl hover:shadow-xl transition-all hover:scale-105 group border-2 border-white/20 w-full sm:w-auto"
              >
                Shop Now
                <ArrowRight className="ml-2 w-4 sm:w-5 h-4 sm:h-5 group-hover:translate-x-1 transition-transform" />
              </Button>
              <Button 
                onClick={() => {
                  const productsSection = document.getElementById('products');
                  productsSection?.scrollIntoView({ behavior: 'smooth' });
                }}
                size="lg" 
                variant="outline" 
                className="text-base sm:text-lg px-6 sm:px-8 py-4 sm:py-6 bg-white/10 backdrop-blur-md border-2 border-white text-white hover:bg-white hover:text-primary transition-all shadow-xl w-full sm:w-auto"
              >
                View Catalog
              </Button>
            </div>
          </div>
        </div>
      </div>
      
      {/* Decorative elements */}
      <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-primary/10 rounded-full blur-3xl animate-pulse"></div>
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-accent/10 rounded-full blur-3xl animate-pulse"></div>
    </section>
  );
};

export default CallToAction;
