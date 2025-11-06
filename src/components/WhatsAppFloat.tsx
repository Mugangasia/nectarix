import React from 'react';
import { MessageCircle } from 'lucide-react';

const WhatsAppFloat: React.FC = () => {
  const phoneNumber = '+254715500100';
  const message = encodeURIComponent('Hello! I\'m interested in your premium syrups. Can you help me?');
  const whatsappUrl = `https://wa.me/${phoneNumber.replace(/[^0-9]/g, '')}?text=${message}`;

  return (
    <div className="fixed bottom-6 right-6 z-50">
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="group flex items-center bg-green-500 hover:bg-green-600 text-white rounded-full shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105"
      >
        {/* Mobile: Just icon */}
        <div className="md:hidden p-4">
          <MessageCircle className="h-6 w-6" />
        </div>
        
        {/* Desktop: Icon + Text */}
        <div className="hidden md:flex items-center space-x-3 py-3 px-5">
          <MessageCircle className="h-5 w-5" />
          <span className="font-medium text-sm whitespace-nowrap">Talk to Us Today</span>
        </div>
        
        {/* Pulse animation */}
        <div className="absolute inset-0 rounded-full bg-green-500 opacity-30 animate-ping"></div>
      </a>
      
      {/* Tooltip for mobile */}
      <div className="md:hidden absolute bottom-full right-0 mb-2 bg-gray-900 text-white text-xs px-2 py-1 rounded whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity duration-200">
        Talk to Us Today
      </div>
    </div>
  );
};

export default WhatsAppFloat;
