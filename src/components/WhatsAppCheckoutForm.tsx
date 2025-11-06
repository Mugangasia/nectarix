import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { X, MessageCircle, User, Phone, MapPin, Mail } from 'lucide-react';
import { useCart } from '@/contexts/CartContext';
import { toast } from 'sonner';

interface CustomerDetails {
  name: string;
  phone: string;
  email: string;
  location: string;
  address: string;
  notes: string;
}

interface WhatsAppCheckoutFormProps {
  isOpen: boolean;
  onClose: () => void;
}

const WhatsAppCheckoutForm: React.FC<WhatsAppCheckoutFormProps> = ({ isOpen, onClose }) => {
  const { cartItems, getCartTotal, clearCart } = useCart();
  const [customerDetails, setCustomerDetails] = useState<CustomerDetails>({
    name: '',
    phone: '',
    email: '',
    location: '',
    address: '',
    notes: ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleInputChange = (field: keyof CustomerDetails, value: string) => {
    setCustomerDetails(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const generateWhatsAppMessage = () => {
    const phoneNumber = '+254715500100';
    let message = '🛒 *NEW ORDER REQUEST*\n\n';
    
    // Customer Details
    message += '👤 *CUSTOMER DETAILS:*\n';
    message += `• Name: ${customerDetails.name}\n`;
    message += `• Phone: ${customerDetails.phone}\n`;
    if (customerDetails.email) message += `• Email: ${customerDetails.email}\n`;
    message += `• Location: ${customerDetails.location}\n`;
    message += `• Address: ${customerDetails.address}\n\n`;
    
    // Order Details
    message += '📋 *ORDER DETAILS:*\n';
    cartItems.forEach((item, index) => {
      message += `${index + 1}. *${item.name}*\n`;
      message += `   • Quantity: ${item.quantity}\n`;
      message += `   • Unit Price: KES ${item.priceWithVat.toFixed(2)}\n`;
      message += `   • Subtotal: KES ${(item.priceWithVat * item.quantity).toFixed(2)}\n\n`;
    });
    
    // Order Summary
    message += '💰 *ORDER SUMMARY:*\n';
    message += `• Total Items: ${cartItems.reduce((sum, item) => sum + item.quantity, 0)}\n`;
    message += `• *Total Amount: KES ${getCartTotal().toFixed(2)}*\n\n`;
    
    // Additional Notes
    if (customerDetails.notes) {
      message += '📝 *ADDITIONAL NOTES:*\n';
      message += `${customerDetails.notes}\n\n`;
    }
    
    message += '✅ Please confirm this order and provide delivery information.\n\n';
    message += 'Thank you for choosing Nectarix Premium Syrups! 🥤';
    
    const encodedMessage = encodeURIComponent(message);
    return `https://wa.me/${phoneNumber.replace(/[^0-9]/g, '')}?text=${encodedMessage}`;
  };

  const handleSubmitOrder = async () => {
    // Validate required fields
    if (!customerDetails.name || !customerDetails.phone || !customerDetails.location || !customerDetails.address) {
      toast.error('Please fill in all required fields');
      return;
    }

    if (cartItems.length === 0) {
      toast.error('Your cart is empty');
      return;
    }

    setIsSubmitting(true);

    try {
      const whatsappUrl = generateWhatsAppMessage();
      window.open(whatsappUrl, '_blank');
      
      // Clear cart and close form
      clearCart();
      onClose();
      
      toast.success('Order sent to WhatsApp! We will contact you shortly.');
    } catch (error) {
      toast.error('Something went wrong. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (!isOpen) return null;

  return (
    <>
      {/* Overlay */}
      <div className="fixed inset-0 bg-black/50 z-50" onClick={onClose} />
      
      {/* Form Modal */}
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
        <div className="bg-white rounded-lg shadow-xl w-full max-w-md max-h-[90vh] overflow-y-auto">
          {/* Header */}
          <div className="flex items-center justify-between p-4 border-b">
            <h3 className="text-lg font-semibold flex items-center gap-2">
              <MessageCircle className="h-5 w-5 text-green-500" />
              Complete Your Order
            </h3>
            <button
              onClick={onClose}
              className="p-1 hover:bg-gray-100 rounded-full"
              aria-label="Close form"
              title="Close form"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          {/* Form Content */}
          <div className="p-4 space-y-4">
            {/* Customer Details Section */}
            <div>
              <h4 className="font-medium text-gray-900 mb-3 flex items-center gap-2">
                <User className="h-4 w-4" />
                Customer Information
              </h4>
              
              <div className="space-y-3">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    value={customerDetails.name}
                    onChange={(e) => handleInputChange('name', e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                    placeholder="Enter your full name"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Phone Number *
                  </label>
                  <input
                    type="tel"
                    value={customerDetails.phone}
                    onChange={(e) => handleInputChange('phone', e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                    placeholder="+254 7XX XXX XXX"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Email (Optional)
                  </label>
                  <input
                    type="email"
                    value={customerDetails.email}
                    onChange={(e) => handleInputChange('email', e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                    placeholder="your.email@example.com"
                  />
                </div>
              </div>
            </div>

            {/* Location Details Section */}
            <div>
              <h4 className="font-medium text-gray-900 mb-3 flex items-center gap-2">
                <MapPin className="h-4 w-4" />
                Delivery Information
              </h4>
              
              <div className="space-y-3">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    City/Town *
                  </label>
                  <input
                    type="text"
                    value={customerDetails.location}
                    onChange={(e) => handleInputChange('location', e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                    placeholder="e.g., Nairobi, Mombasa, Kisumu"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Delivery Address *
                  </label>
                  <textarea
                    value={customerDetails.address}
                    onChange={(e) => handleInputChange('address', e.target.value)}
                    rows={3}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent resize-none"
                    placeholder="Enter your complete delivery address including landmarks"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Additional Notes (Optional)
                  </label>
                  <textarea
                    value={customerDetails.notes}
                    onChange={(e) => handleInputChange('notes', e.target.value)}
                    rows={2}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent resize-none"
                    placeholder="Any special instructions or preferences"
                  />
                </div>
              </div>
            </div>

            {/* Order Summary */}
            <div className="border-t pt-4">
              <h4 className="font-medium text-gray-900 mb-2">Order Summary</h4>
              <div className="bg-gray-50 rounded-lg p-3">
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600">
                    {cartItems.reduce((sum, item) => sum + item.quantity, 0)} items
                  </span>
                  <span className="font-bold text-green-600">
                    KES {getCartTotal().toFixed(2)}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Footer */}
          <div className="border-t p-4 space-y-3">
            <Button
              onClick={handleSubmitOrder}
              disabled={isSubmitting}
              className="w-full bg-green-500 hover:bg-green-600 text-white flex items-center justify-center gap-2"
            >
              {isSubmitting ? (
                'Sending Order...'
              ) : (
                <>
                  <MessageCircle className="h-4 w-4" />
                  Send Order via WhatsApp
                </>
              )}
            </Button>
            <p className="text-xs text-gray-500 text-center">
              Your order will be sent to our WhatsApp for immediate processing
            </p>
          </div>
        </div>
      </div>
    </>
  );
};

export default WhatsAppCheckoutForm;
