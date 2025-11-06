import React from 'react';
import { Button } from '@/components/ui/button';
import heroImage from '@/assets/hero-products.png';

const Hero: React.FC = () => {
  return (
    <div className="relative overflow-hidden min-h-[70vh] md:min-h-[80vh] w-full">
      {/* Background Image - Full Width */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${heroImage})` }}
      >
        {/* Subtle gradient overlay for text readability */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/40 via-transparent to-transparent"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent"></div>
      </div>
      
      {/* Content */}
      <div className="relative z-10 h-full flex items-center">
        <div className="container mx-auto px-4 sm:px-6 md:px-12 py-12 sm:py-20 md:py-32">
          <div className="max-w-2xl backdrop-blur-sm bg-black/10 p-6 sm:p-8 md:p-12 rounded-2xl">
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-4 sm:mb-6 leading-tight text-white drop-shadow-lg">
              One Drop, <span className="text-nextarix-orange drop-shadow-lg">Infinite Possibilities</span>
            </h1>
            <p className="text-base sm:text-lg md:text-xl mb-6 sm:mb-8 text-white drop-shadow-md max-w-lg">
              Premium cocktail and mocktail syrups crafted for exceptional taste experiences. Transform your drinks with Nectarix.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
              <Button 
                onClick={() => {
                  const productsSection = document.getElementById('products');
                  productsSection?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="bg-nextarix-orange text-white hover:bg-nextarix-orange/90 hover:scale-105 transition-transform font-semibold text-base sm:text-lg px-6 sm:px-8 py-4 sm:py-6 shadow-xl w-full sm:w-auto"
              >
                Shop Now
              </Button>
              <Button 
                onClick={() => {
                  const aboutSection = document.getElementById('about');
                  aboutSection?.scrollIntoView({ behavior: 'smooth' });
                }}
                variant="outline" 
                className="bg-white/10 backdrop-blur-md border-2 border-white text-white hover:bg-white hover:text-nextarix-orange transition-all font-semibold text-base sm:text-lg px-6 sm:px-8 py-4 sm:py-6 shadow-xl w-full sm:w-auto"
              >
                Learn More
              </Button>
            </div>
          </div>
        </div>
      </div>
      
      {/* Bottom fade for smooth transition */}
      <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-background via-background/50 to-transparent"></div>
    </div>
  );
};

export default Hero;
