
import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { CheckCircle } from 'lucide-react';

const CheckoutSuccess = () => {
  const location = useLocation();
  const navigate = useNavigate();
  
  // Get order data from state or use placeholders
  const orderNumber = location.state?.orderNumber || "UNKNOWN";
  const customerName = location.state?.customerName || "valued customer";
  
  return (
    <div className="container max-w-2xl mx-auto py-20 px-4 text-center">
      <div className="bg-white p-8 rounded-xl shadow-sm border">
        <div className="flex justify-center mb-6">
          <div className="rounded-full bg-green-100 p-3">
            <CheckCircle size={48} className="text-green-600" />
          </div>
        </div>
        
        <h1 className="text-3xl font-bold mb-2">Order Confirmed!</h1>
        <p className="text-gray-600 mb-6">
          Thank you, {customerName}, for your order.
        </p>
        
        <div className="bg-gray-50 p-6 rounded-lg mb-8">
          <p className="text-sm text-gray-500 mb-2">Order Reference</p>
          <p className="text-xl font-semibold">{orderNumber}</p>
        </div>
        
        <p className="mb-8 text-gray-600">
          We've received your order and it's being processed. 
          Our team will contact you shortly with delivery details.
        </p>
        
        <Button 
          onClick={() => navigate('/')}
          className="bg-nextarix-orange hover:bg-nextarix-orange/90"
        >
          Continue Shopping
        </Button>
      </div>
    </div>
  );
};

export default CheckoutSuccess;
