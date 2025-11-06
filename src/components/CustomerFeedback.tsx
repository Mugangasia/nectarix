import React from 'react';
import { Star, Quote, User, MapPin } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';

interface Testimonial {
  id: string;
  name: string;
  location: string;
  rating: number;
  comment: string;
  product: string;
  date: string;
  avatar?: string;
}

const testimonials: Testimonial[] = [
  {
    id: '1',
    name: 'Sarah Wanjiku',
    location: 'Nairobi, Kenya',
    rating: 5,
    comment: 'The Strawberry Syrup is absolutely amazing! I use it in my morning smoothies and evening cocktails. The flavor is so authentic and rich. My guests always ask where I get it from!',
    product: 'Strawberry Syrup',
    date: 'October 2025'
  },
  {
    id: '2',
    name: 'James Mwangi',
    location: 'Mombasa, Kenya',
    rating: 5,
    comment: 'As a bartender, I can confidently say these syrups are top-notch quality. The Blue Curaçao and Lime syrups have transformed our cocktail menu. Customers love the vibrant colors and authentic taste.',
    product: 'Blue Curaçao & Lime Syrups',
    date: 'September 2025'
  },
  {
    id: '3',
    name: 'Grace Nyambura',
    location: 'Kisumu, Kenya',
    rating: 5,
    comment: 'I run a small café and these syrups have been a game-changer! The Vanilla and Caramel syrups are customer favorites. Great quality and the bottles last a long time.',
    product: 'Vanilla & Caramel Syrups',
    date: 'October 2025'
  },
  {
    id: '4',
    name: 'Michael Ochieng',
    location: 'Nakuru, Kenya',
    rating: 4,
    comment: 'Ordered the sugar-free collection for my diabetic wife. She loves them! The taste is incredible and you cannot tell they are sugar-free. Fast delivery via WhatsApp too.',
    product: 'Sugar-Free Collection',
    date: 'September 2025'
  },
  {
    id: '5',
    name: 'Diana Akinyi',
    location: 'Eldoret, Kenya',
    rating: 5,
    comment: 'The Nectaberry syrup is unique and so delicious! Perfect for special occasions. The packaging is beautiful and the customer service is excellent. Highly recommend!',
    product: 'Nectaberry Syrup',
    date: 'October 2025'
  },
  {
    id: '6',
    name: 'Peter Kimani',
    location: 'Thika, Kenya',
    rating: 5,
    comment: 'Been using Nectarix syrups for my home bar for 6 months now. The Mojito and Piña Colada syrups make party planning so much easier. Quality is consistently excellent!',
    product: 'Mojito & Piña Colada Syrups',
    date: 'August 2025'
  }
];

const CustomerFeedback: React.FC = () => {
  const renderStars = (rating: number) => {
    return (
      <div className="flex items-center gap-1">
        {[...Array(5)].map((_, i) => (
          <Star
            key={i}
            className={`w-4 h-4 ${
              i < rating ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'
            }`}
          />
        ))}
      </div>
    );
  };

  return (
    <section className="py-12 sm:py-16 md:py-20 bg-gradient-to-br from-gray-50 to-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12 sm:mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-800 mb-4 sm:mb-6">
            What Our <span className="text-nextarix-orange">Customers</span> Say
          </h2>
          <p className="text-base sm:text-lg text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Don't just take our word for it. Here's what our amazing customers across Kenya have to say about their Nectarix experience.
          </p>
          
          {/* Overall Stats */}
          <div className="flex items-center justify-center gap-6 mt-8 p-6 bg-white rounded-2xl shadow-lg max-w-md mx-auto">
            <div className="text-center">
              <div className="flex items-center justify-center gap-1 mb-1">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                ))}
              </div>
              <p className="text-2xl font-bold text-gray-800">4.9/5</p>
              <p className="text-sm text-gray-600">Average Rating</p>
            </div>
            <div className="h-12 w-px bg-gray-200"></div>
            <div className="text-center">
              <p className="text-2xl font-bold text-nextarix-orange">500+</p>
              <p className="text-sm text-gray-600">Happy Customers</p>
            </div>
          </div>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {testimonials.map((testimonial) => (
            <Card key={testimonial.id} className="bg-white border-0 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
              <CardContent className="p-6">
                {/* Quote Icon */}
                <div className="flex justify-between items-start mb-4">
                  <Quote className="w-8 h-8 text-nextarix-orange/30" />
                  {renderStars(testimonial.rating)}
                </div>

                {/* Comment */}
                <p className="text-gray-700 mb-6 leading-relaxed text-sm sm:text-base">
                  "{testimonial.comment}"
                </p>

                {/* Product */}
                <div className="mb-4">
                  <span className="inline-block bg-nextarix-orange/10 text-nextarix-orange px-3 py-1 rounded-full text-xs font-medium">
                    {testimonial.product}
                  </span>
                </div>

                {/* Customer Info */}
                <div className="flex items-center gap-3 pt-4 border-t border-gray-100">
                  <div className="w-10 h-10 bg-gradient-to-br from-nextarix-orange to-nextarix-orange/70 rounded-full flex items-center justify-center">
                    <User className="w-5 h-5 text-white" />
                  </div>
                  <div className="flex-1">
                    <p className="font-semibold text-gray-800 text-sm">{testimonial.name}</p>
                    <div className="flex items-center gap-1 text-xs text-gray-500">
                      <MapPin className="w-3 h-3" />
                      <span>{testimonial.location}</span>
                    </div>
                  </div>
                  <div className="text-xs text-gray-400">
                    {testimonial.date}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Call to Action */}
        <div className="text-center mt-12 sm:mt-16">
          <div className="bg-white rounded-2xl shadow-lg p-6 sm:p-8 max-w-2xl mx-auto">
            <h3 className="text-xl sm:text-2xl font-bold text-gray-800 mb-3">
              Join Our Happy Customers!
            </h3>
            <p className="text-gray-600 mb-6 text-sm sm:text-base">
              Share your Nectarix experience and help others discover the magic of premium syrups.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <button 
                onClick={() => {
                  const productsSection = document.getElementById('products');
                  productsSection?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="bg-nextarix-orange hover:bg-nextarix-orange/90 text-white px-6 py-3 rounded-full font-medium transition-colors text-sm sm:text-base"
              >
                Shop Now
              </button>
              <button 
                onClick={() => {
                  const phoneNumber = '+254715500100';
                  const message = encodeURIComponent('Hi! I would love to share my feedback about Nectarix syrups.');
                  const whatsappUrl = `https://wa.me/${phoneNumber.replace(/[^0-9]/g, '')}?text=${message}`;
                  window.open(whatsappUrl, '_blank');
                }}
                className="bg-white border-2 border-nextarix-orange text-nextarix-orange hover:bg-nextarix-orange hover:text-white px-6 py-3 rounded-full font-medium transition-all text-sm sm:text-base"
              >
                Share Your Review
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CustomerFeedback;
