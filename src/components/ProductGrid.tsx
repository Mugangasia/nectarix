
import React, { useState } from 'react';
import ProductCard from './ProductCard';
import { getRegularProducts, getSugarFreeProducts, Product } from '@/data/products';
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const ProductGrid: React.FC = () => {
  const [filter, setFilter] = useState("");
  
  const regularProducts = getRegularProducts();
  const sugarFreeProducts = getSugarFreeProducts();
  
  const filterProducts = (products: Product[]) => {
    if (!filter) return products;
    return products.filter(product => 
      product.name.toLowerCase().includes(filter.toLowerCase()) ||
      product.description.toLowerCase().includes(filter.toLowerCase())
    );
  };

  const filteredRegular = filterProducts(regularProducts);
  const filteredSugarFree = filterProducts(sugarFreeProducts);

  return (
    <section id="products" className="py-12 sm:py-16 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-8 sm:mb-12">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-800 mb-4">Our Premium Syrups</h2>
            <p className="text-gray-600 max-w-xl mx-auto text-sm sm:text-base px-4">
              Discover our range of premium syrups crafted to elevate your cocktails, mocktails, and beverages to new heights of flavor.
            </p>
            <div className="mt-4 sm:mt-6 max-w-md mx-auto px-4">
              <input 
                type="text"
                placeholder="Search syrups..."
                className="w-full px-3 sm:px-4 py-2 sm:py-2.5 rounded-full border border-gray-300 focus:outline-none focus:ring-2 focus:ring-nextarix-orange focus:border-transparent text-sm sm:text-base"
                value={filter}
                onChange={(e) => setFilter(e.target.value)}
              />
            </div>
          </div>

        <Tabs defaultValue="regular">
          <TabsList className="grid w-full grid-cols-2 mb-6 sm:mb-8 max-w-md mx-auto">
            <TabsTrigger value="regular" className="text-sm sm:text-lg">Regular Syrups</TabsTrigger>
            <TabsTrigger value="sugarfree" className="text-sm sm:text-lg">Sugar-Free Syrups</TabsTrigger>
          </TabsList>
          <TabsContent value="regular">
            {filteredRegular.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6">
                {filteredRegular.map(product => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            ) : (
              <p className="text-center py-8 sm:py-12 text-gray-500 text-sm sm:text-base">No products found. Try a different search term.</p>
            )}
          </TabsContent>
          <TabsContent value="sugarfree">
            {filteredSugarFree.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6">
                {filteredSugarFree.map(product => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            ) : (
              <p className="text-center py-8 sm:py-12 text-gray-500 text-sm sm:text-base">No sugar-free products found. Try a different search term.</p>
            )}
          </TabsContent>
        </Tabs>
        </div>
      </div>
    </section>
  );
};

export default ProductGrid;
