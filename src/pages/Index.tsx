
import React from 'react';
import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import ProductPromotion from '@/components/ProductPromotion';
import ProductGrid from '@/components/ProductGrid';
import CallToAction from '@/components/CallToAction';
import CustomerFeedback from '@/components/CustomerFeedback';
import Footer from '@/components/Footer';
import Cart from '@/components/Cart';
import WhatsAppFloat from '@/components/WhatsAppFloat';
import { CartProvider } from '@/contexts/CartContext';

const Index = () => {
  return (
    <CartProvider>
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-grow">
          <Hero />
          <ProductPromotion />
          <ProductGrid />
          <CustomerFeedback />
          <CallToAction />
          <section id="about" className="py-12 sm:py-16 bg-white">
            <div className="container mx-auto px-4">
              <div className="max-w-4xl mx-auto text-center">
                <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-800 mb-4 sm:mb-6">About Nectarix</h2>
                <p className="text-base sm:text-lg text-gray-600 mb-6 sm:mb-8 px-4">
                  Nectarix is a premium syrup making company specializing in high-quality cocktail and mocktail syrups. 
                  Our mission is to provide exceptional flavor experiences that transform ordinary drinks into extraordinary ones.
                </p>
                <p className="text-base sm:text-lg text-gray-600 mb-6 sm:mb-8 px-4">
                  With our tagline "One Drop, Infinite Possibilities," we believe in the power of quality ingredients and
                  expert craftsmanship to create syrups that inspire creativity behind the bar and in the kitchen.
                </p>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8 mt-8 sm:mt-12">
                  <div className="p-4 sm:p-6 bg-gray-50 rounded-xl">
                    <h3 className="text-lg sm:text-xl font-bold text-nextarix-orange mb-2 sm:mb-3">Premium Quality</h3>
                    <p className="text-gray-600 text-sm sm:text-base">Only the finest ingredients go into our syrups, ensuring exceptional taste every time.</p>
                  </div>
                  <div className="p-4 sm:p-6 bg-gray-50 rounded-xl">
                    <h3 className="text-lg sm:text-xl font-bold text-nextarix-orange mb-2 sm:mb-3">Expert Crafted</h3>
                    <p className="text-gray-600 text-sm sm:text-base">Each flavor is developed by skilled mixologists for perfect balance and integration.</p>
                  </div>
                  <div className="p-4 sm:p-6 bg-gray-50 rounded-xl">
                    <h3 className="text-lg sm:text-xl font-bold text-nextarix-orange mb-2 sm:mb-3">Diverse Range</h3>
                    <p className="text-gray-600 text-sm sm:text-base">From classic flavors to unique blends, we offer options for every taste preference.</p>
                  </div>
                </div>
              </div>
            </div>
          </section>
          <section id="contact" className="py-12 sm:py-16 bg-gray-50">
            <div className="container mx-auto px-4">
              <div className="max-w-4xl mx-auto text-center">
                <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-800 mb-4 sm:mb-6">Get In Touch</h2>
                <p className="text-base sm:text-lg text-gray-600 mb-6 sm:mb-8 px-4">
                  Have questions or want to place a custom order? Reach out to us and we'll be happy to assist you.
                </p>
                <form 
                  className="max-w-lg mx-auto px-4"
                  onSubmit={(e) => {
                    e.preventDefault();
                    const formData = new FormData(e.target as HTMLFormElement);
                    const data = {
                      name: formData.get('name'),
                      email: formData.get('email'),
                      message: formData.get('message')
                    };
                    console.log('Form submitted:', data);
                    alert('Thank you for your message! We will get back to you soon.');
                    (e.target as HTMLFormElement).reset();
                  }}
                >
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6 mb-4 sm:mb-6">
                    <input
                      type="text"
                      name="name"
                      placeholder="Your Name"
                      required
                      className="w-full px-3 sm:px-4 py-2.5 sm:py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-nextarix-orange focus:border-transparent text-sm sm:text-base"
                    />
                    <input
                      type="email"
                      name="email"
                      placeholder="Your Email"
                      required
                      className="w-full px-3 sm:px-4 py-2.5 sm:py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-nextarix-orange focus:border-transparent text-sm sm:text-base"
                    />
                  </div>
                  <textarea
                    name="message"
                    rows={5}
                    placeholder="Your Message"
                    required
                    className="w-full px-3 sm:px-4 py-2.5 sm:py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-nextarix-orange focus:border-transparent mb-4 sm:mb-6 text-sm sm:text-base resize-none"
                  ></textarea>
                  <button
                    type="submit"
                    className="bg-nextarix-orange hover:bg-nextarix-orange/90 text-white font-medium px-6 sm:px-8 py-2.5 sm:py-3 rounded-lg w-full md:w-auto transition-colors text-sm sm:text-base"
                  >
                    Send Message
                  </button>
                </form>
              </div>
            </div>
          </section>
        </main>
        <Footer />
        <Cart />
        <WhatsAppFloat />
      </div>
    </CartProvider>
  );
};

export default Index;
