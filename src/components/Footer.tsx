
import React from 'react';
import { Facebook, Instagram, Twitter, Mail, Phone, MapPin } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-900 text-white pt-12 sm:pt-16 pb-6 sm:pb-8">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          {/* Company Info */}
          <div className="text-center md:text-left">
            <img 
              src="/images/logo.png" 
              alt="Nectarix Logo" 
              className="h-10 sm:h-12 mb-3 sm:mb-4 mx-auto md:mx-0" 
            />
            <p className="text-gray-300 mb-3 sm:mb-4 text-sm sm:text-base">
              Premium syrup makers dedicated to crafting exceptional flavor experiences for your cocktails and mocktails.
            </p>
            <div className="flex space-x-4 justify-center md:justify-start">
              <a href="#" className="text-gray-400 hover:text-nextarix-orange transition-colors">
                <Facebook size={20} />
              </a>
              <a href="#" className="text-gray-400 hover:text-nextarix-orange transition-colors">
                <Instagram size={20} />
              </a>
              <a href="#" className="text-gray-400 hover:text-nextarix-orange transition-colors">
                <Twitter size={20} />
              </a>
            </div>
          </div>
          
          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-bold mb-4 border-b border-gray-700 pb-2">Quick Links</h3>
            <ul className="space-y-2">
              <li><a href="#" className="text-gray-300 hover:text-nextarix-orange transition-colors">Home</a></li>
              <li><a href="#products" className="text-gray-300 hover:text-nextarix-orange transition-colors">Products</a></li>
              <li><a href="#about" className="text-gray-300 hover:text-nextarix-orange transition-colors">About Us</a></li>
              <li><a href="#contact" className="text-gray-300 hover:text-nextarix-orange transition-colors">Contact</a></li>
              <li><a href="#" className="text-gray-300 hover:text-nextarix-orange transition-colors">FAQs</a></li>
            </ul>
          </div>
          
          {/* Products */}
          <div>
            <h3 className="text-lg font-bold mb-4 border-b border-gray-700 pb-2">Products</h3>
            <ul className="space-y-2">
              <li><a href="#" className="text-gray-300 hover:text-nextarix-orange transition-colors">Regular Syrups</a></li>
              <li><a href="#" className="text-gray-300 hover:text-nextarix-orange transition-colors">Sugar-Free Syrups</a></li>
              <li><a href="#" className="text-gray-300 hover:text-nextarix-orange transition-colors">Bulk Orders</a></li>
              <li><a href="#" className="text-gray-300 hover:text-nextarix-orange transition-colors">Corporate Orders</a></li>
              <li><a href="#" className="text-gray-300 hover:text-nextarix-orange transition-colors">Hospitality Solutions</a></li>
            </ul>
          </div>
          
          {/* Contact */}
          <div>
            <h3 className="text-lg font-bold mb-4 border-b border-gray-700 pb-2">Contact Us</h3>
            <ul className="space-y-3">
              <li className="flex items-start">
                <MapPin className="mr-2 h-5 w-5 text-nextarix-orange flex-shrink-0 mt-0.5" />
                <span className="text-gray-300"> Nairobi, Kenya</span>
              </li>
              <li className="flex items-center">
                <Phone className="mr-2 h-5 w-5 text-nextarix-orange flex-shrink-0" />
                <a href="tel:+254715500100" className="text-gray-300 hover:text-nextarix-orange transition-colors"> +254 715 500100 </a>
              </li>
              <li className="flex items-center">
                <Mail className="mr-2 h-5 w-5 text-nextarix-orange flex-shrink-0" />
                <a href="mailto:info@nectarix.com" className="text-gray-300 hover:text-nextarix-orange transition-colors">info@nectarix.com</a>
              </li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-gray-800 mt-12 pt-8 text-center text-gray-400 text-sm">
          <p>&copy; {new Date().getFullYear()} Nectarix. All rights reserved.</p>
          <div className="mt-2 flex justify-center space-x-6">
            <a href="#" className="hover:text-nextarix-orange transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-nextarix-orange transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
