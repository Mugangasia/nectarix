
import React from 'react';
import { Product } from '@/data/products';
import { Button } from '@/components/ui/button';
import { ShoppingCart } from 'lucide-react';
import { useCart } from '@/contexts/CartContext';

interface ProductCardProps {
  product: Product;
}

const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { addToCart } = useCart();
  
  const getBottleColor = () => {
    switch(true) {
      case product.name.toLowerCase().includes('strawberry'):
        return 'bg-gradient-to-b from-nextarix-strawberry to-nextarix-strawberry/70';
      case product.name.toLowerCase().includes('blue'):
        return 'bg-gradient-to-b from-nextarix-blueberry to-nextarix-blueberry/70';
      case product.name.toLowerCase().includes('chocolate'):
        return 'bg-gradient-to-b from-nextarix-chocolate to-nextarix-chocolate/70';
      case product.name.toLowerCase().includes('vanilla'):
        return 'bg-gradient-to-b from-nextarix-vanilla to-nextarix-vanilla/70';
      case product.name.toLowerCase().includes('peach'):
        return 'bg-gradient-to-b from-nextarix-peach to-nextarix-peach/70';
      case product.name.toLowerCase().includes('mint'):
      case product.name.toLowerCase().includes('peppermint'):
        return 'bg-gradient-to-b from-nextarix-mint to-nextarix-mint/70';
      case product.name.toLowerCase().includes('caramel'):
        return 'bg-gradient-to-b from-nextarix-caramel to-nextarix-caramel/70';
      case product.name.toLowerCase().includes('grenadine'):
        return 'bg-gradient-to-b from-nextarix-grenadine to-nextarix-grenadine/70';
      case product.name.toLowerCase().includes('hazelnut'):
        return 'bg-gradient-to-b from-nextarix-hazelnut to-nextarix-hazelnut/70';
      case product.name.toLowerCase().includes('lime'):
        return 'bg-gradient-to-b from-nextarix-lime to-nextarix-lime/70';
      case product.name.toLowerCase().includes('coconut'):
        return 'bg-gradient-to-b from-nextarix-coconut to-nextarix-coconut/70';
      case product.name.toLowerCase().includes('simple'):
        return 'bg-gradient-to-b from-nextarix-simple to-nextarix-simple/70';
      case product.name.toLowerCase().includes('lavender'):
        return 'bg-gradient-to-b from-nextarix-lavender to-nextarix-lavender/70';
      case product.name.toLowerCase().includes('mojito'):
        return 'bg-gradient-to-b from-nextarix-mojito to-nextarix-mojito/70';
      case product.name.toLowerCase().includes('colada'):
        return 'bg-gradient-to-b from-nextarix-pinacolada to-nextarix-pinacolada/70';
      case product.name.toLowerCase().includes('nectaberry'):
        return 'bg-gradient-to-b from-nextarix-nectaberry to-nextarix-nectaberry/70';
      default:
        return 'bg-gradient-to-b from-nextarix-orange to-nextarix-orange/70';
    }
  };

  return (
    <div className="syrup-card bg-white rounded-xl shadow-md h-full flex flex-col">
      <div className="relative p-4 flex justify-center items-center h-56 overflow-hidden rounded-t-xl">
        <div className={`absolute inset-0 ${getBottleColor()} opacity-80`}></div>
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmZmZmYiIGZpbGwtb3BhY2l0eT0iMC4xIj48cGF0aCBkPSJNMzYgMzRjMC0yLjIxLTEuNzktNC00LTRzLTQgMS43OS00IDQgMS43OSA0IDQgNCA0LTEuNzkgNC00ek0yNCAzNGMwLTIuMjEtMS43OS00LTQtNHMtNCAxLjc5LTQgNCAzLjc5IDQgNCA0IDQtMS43OSA0LTR6bTI0IDBjMC0yLjIxLTEuNzktNC00LTRzLTQgMS43OS00IDQgMS43OSA0IDQgNCA0LTEuNzkgNC00eiI+PC9wYXRoPjwvZz48L2c+PC9zdmc+')] opacity-30"></div>
        <div className="relative z-10 transform transition-transform duration-300 hover:scale-110">
          {product.image !== '/placeholder.svg' ? (
            <img 
              src={product.image} 
              alt={product.name}
              className="w-32 h-48 object-contain mx-auto"
              onError={(e) => {
                // Fallback to stylized bottle if image fails to load
                e.currentTarget.style.display = 'none';
                const fallback = e.currentTarget.nextElementSibling as HTMLElement;
                if (fallback) fallback.style.display = 'flex';
              }}
            />
          ) : null}
          <div className={`w-20 h-48 bg-white/20 backdrop-blur-sm rounded-full mx-auto flex items-center justify-center ${product.image !== '/placeholder.svg' ? 'hidden' : 'flex'}`}>
            <div className="w-12 h-40 rounded-full bg-white/30 backdrop-blur-md"></div>
          </div>
        </div>
        {product.category === 'sugar-free' && (
          <span className="absolute top-2 right-2 bg-white/90 text-nextarix-orange px-2 py-1 rounded-full text-xs font-semibold">
            Sugar Free
          </span>
        )}
        {product.outOfStock && (
          <span className="absolute top-2 left-2 bg-red-500 text-white px-2 py-1 rounded-full text-xs font-semibold">
            Out Of Stock
          </span>
        )}
      </div>
      
      <div className="p-4 flex-1 flex flex-col">
        <div className="flex justify-between items-start">
          <h3 className="font-bold text-lg mb-2 text-gray-800">{product.name}</h3>
          <span className="text-xs text-gray-500">{product.code}</span>
        </div>
        <p className="text-sm text-gray-600 mb-4 flex-1">{product.description}</p>
        
        <div className="mt-auto">
          <div className="flex justify-between items-center mb-4">
            <div className={product.outOfStock ? 'opacity-60' : ''}>
              <span className="text-lg font-bold text-nextarix-orange">KES {product.priceWithVat.toFixed(2)}</span>
              <span className="text-xs block text-gray-500">Inc. VAT | {product.volume}</span>
              {product.outOfStock && (
                <span className="text-xs block text-red-500 font-semibold">Currently Unavailable</span>
              )}
            </div>
            <Button 
              onClick={() => addToCart(product)}
              disabled={product.outOfStock}
              className={`${
                product.outOfStock 
                  ? 'bg-gray-400 cursor-not-allowed' 
                  : 'bg-nextarix-orange hover:bg-nextarix-orange/90'
              } text-white rounded-full h-10 w-10 flex items-center justify-center p-0`}
            >
              <ShoppingCart className="h-5 w-5" />
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
