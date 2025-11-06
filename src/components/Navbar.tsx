
import React from 'react';
import { ShoppingCart, Menu, X, Phone } from 'lucide-react';
import { useCart } from '@/contexts/CartContext';
import { Button } from '@/components/ui/button';
import { useState } from 'react';

const Navbar: React.FC = () => {
  const { getCartCount, toggleCart } = useCart();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const toggleMobileMenu = () => {
    setMobileMenuOpen(!mobileMenuOpen);
  };

  return (
    <nav className="sticky top-0 z-50 bg-white/90 backdrop-blur-md shadow-sm">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center">
            <a href="/" className="flex items-center">
              <img 
                src="/images/logo.png" 
                alt="Nectarix Logo" 
                className="h-10 md:h-12" 
              />
            </a>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <a 
              href="#" 
              onClick={(e) => {
                e.preventDefault();
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="text-gray-700 hover:text-nextarix-orange transition-colors font-medium cursor-pointer"
            >
              Home
            </a>
            <a 
              href="#products" 
              onClick={(e) => {
                e.preventDefault();
                const section = document.getElementById('products');
                section?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="text-gray-700 hover:text-nextarix-orange transition-colors font-medium cursor-pointer"
            >
              Products
            </a>
            <a 
              href="#about" 
              onClick={(e) => {
                e.preventDefault();
                const section = document.getElementById('about');
                section?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="text-gray-700 hover:text-nextarix-orange transition-colors font-medium cursor-pointer"
            >
              About Us
            </a>
            <a 
              href="#contact" 
              onClick={(e) => {
                e.preventDefault();
                const section = document.getElementById('contact');
                section?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="text-gray-700 hover:text-nextarix-orange transition-colors font-medium cursor-pointer"
            >
              Contact
            </a>
          </div>

          <div className="flex items-center space-x-4">
            {/* Phone Number - Hidden on mobile */}
            <div className="hidden lg:flex items-center space-x-2 text-gray-700">
              <Phone className="h-4 w-4 text-nextarix-orange" />
              <a 
                href="tel:+254715500100" 
                className="text-sm font-medium hover:text-nextarix-orange transition-colors"
              >
                +254 715 500100
              </a>
            </div>
            
            <Button 
              onClick={toggleCart}
              variant="outline"
              className="relative p-2"
            >
              <ShoppingCart className="h-5 w-5 text-nextarix-orange" />
              {getCartCount() > 0 && (
                <span className="absolute -top-2 -right-2 bg-nextarix-orange text-white text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center">
                  {getCartCount()}
                </span>
              )}
            </Button>
            
            {/* Mobile menu button */}
            <div className="md:hidden">
              <Button 
                onClick={toggleMobileMenu}
                variant="ghost"
                className="p-2"
              >
                {mobileMenuOpen ? (
                  <X className="h-6 w-6 text-nextarix-orange" />
                ) : (
                  <Menu className="h-6 w-6 text-nextarix-orange" />
                )}
              </Button>
            </div>
          </div>
        </div>
        
        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <div className="md:hidden mt-4 pb-4 space-y-3 sm:space-y-4 bg-white/95 backdrop-blur-md rounded-lg mx-4 p-4 shadow-lg">
            <a 
              href="#" 
              onClick={(e) => {
                e.preventDefault();
                window.scrollTo({ top: 0, behavior: 'smooth' });
                setMobileMenuOpen(false);
              }}
              className="block text-gray-700 hover:text-nextarix-orange transition-colors font-medium cursor-pointer py-2 text-center"
            >
              Home
            </a>
            <a 
              href="#products" 
              onClick={(e) => {
                e.preventDefault();
                const section = document.getElementById('products');
                section?.scrollIntoView({ behavior: 'smooth' });
                setMobileMenuOpen(false);
              }}
              className="block text-gray-700 hover:text-nextarix-orange transition-colors font-medium cursor-pointer py-2 text-center"
            >
              Products
            </a>
            <a 
              href="#about" 
              onClick={(e) => {
                e.preventDefault();
                const section = document.getElementById('about');
                section?.scrollIntoView({ behavior: 'smooth' });
                setMobileMenuOpen(false);
              }}
              className="block text-gray-700 hover:text-nextarix-orange transition-colors font-medium cursor-pointer py-2 text-center"
            >
              About Us
            </a>
            <a 
              href="#contact" 
              onClick={(e) => {
                e.preventDefault();
                const section = document.getElementById('contact');
                section?.scrollIntoView({ behavior: 'smooth' });
                setMobileMenuOpen(false);
              }}
              className="block text-gray-700 hover:text-nextarix-orange transition-colors font-medium cursor-pointer py-2 text-center"
            >
              Contact
            </a>
            {/* Phone Number for Mobile */}
            <div className="flex items-center justify-center space-x-2 pt-3 border-t border-gray-200">
              <Phone className="h-4 w-4 text-nextarix-orange" />
              <a 
                href="tel:+254715500100" 
                className="text-gray-700 hover:text-nextarix-orange transition-colors font-medium"
              >
                +254 715 500100
              </a>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
