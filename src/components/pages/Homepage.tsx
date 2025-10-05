import React from 'react';
import { Button } from '../ui/button';
import { Card, CardContent } from '../ui/card';
import { Badge } from '../ui/badge';
import { Star, ArrowRight, Users, Clock, Award, Instagram } from 'lucide-react';
import { ImageWithFallback } from '../figma/ImageWithFallback';

// Import the beautiful wedding cake hero image
import heroWeddingCake from "figma:asset/f26a38b9c7c29b69155fafb186f170078c8ae328.png";

// Import featured product images
import croissantFeatured from "figma:asset/7b074d4d1e92b8074373d8d5d7852a5ec3c4cee7.png";
import colorfulDonutsFeatured from "figma:asset/0567f15a22b129d3996fa96dc4207b2696172071.png";
import chocolateDonutsFeatured from "figma:asset/078d8b59f8821eebc3707255233bb3f464b180c1.png";

interface HomepageProps {
  onNavigate: (page: string, productId?: string) => void;
}

export const Homepage: React.FC<HomepageProps> = ({ onNavigate }) => {
  const featuredProducts = [
    {
      id: 'prod_butter_croissants',
      name: 'Fresh Butter Croissants',
      price: 15.99,
      image: croissantFeatured,
      category: 'Pastries'
    },
    {
      id: 'prod_colorful_donuts',
      name: 'Rainbow Glazed Donuts',
      price: 21.99,
      image: colorfulDonutsFeatured,
      category: 'Donuts'
    },
    {
      id: 'prod_chocolate_donuts',
      name: 'Chocolate Sprinkle Donuts',
      price: 19.99,
      image: chocolateDonutsFeatured,
      category: 'Donuts'
    }
  ];

  const reviews = [
    {
      id: '1',
      name: 'Sarah Johnson',
      rating: 5,
      comment: 'Absolutely amazing custom cake! The team exceeded my expectations.',
      avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b378?w=100'
    },
    {
      id: '2',
      name: 'Mike Chen',
      rating: 5,
      comment: 'Best cupcakes in town! Fresh, delicious, and beautifully decorated.',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100'
    },
    {
      id: '3',
      name: 'Emily Davis',
      rating: 5,
      comment: 'The attention to detail is incredible. Will definitely order again!',
      avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100'
    }
  ];

  const customSteps = [
    {
      step: 1,
      title: 'Share Your Vision',
      description: 'Tell us about your dream cake or upload inspiration photos',
      icon: '💭'
    },
    {
      step: 2,
      title: 'We Design',
      description: 'Our expert bakers create a custom design just for you',
      icon: '🎨'
    },
    {
      step: 3,
      title: 'You Celebrate',
      description: 'Enjoy your perfect cake delivered fresh to your door',
      icon: '🎉'
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Demo Mode Banner */}
      <div className="bg-warm-yellow border-b border-warm-yellow/40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
          <div className="flex items-center justify-center space-x-2 text-sm">
            <span className="text-lg">🎭</span>
            <span className="font-medium text-gray-900">Demo Mode:</span>
            <span className="text-gray-700">Experience all features with sample data - no real payments required</span>
          </div>
        </div>
      </div>

      {/* Hero Section */}
      <section className="relative h-[70vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <ImageWithFallback
            src={heroWeddingCake}
            alt="Elegant four-tier wedding cake with sugar roses and pearl details"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/20"></div>
        </div>
        
        <div className="relative z-10 text-center max-w-4xl mx-auto px-4">
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-6">
            Turning Your Sweet Dreams into Art
          </h1>
          <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
            Custom cakes, fresh pastries, and artisanal baked goods crafted with love for every celebration
          </p>
          <Button 
            size="lg"
            onClick={() => onNavigate('shop')}
            className="bg-baby-pink hover:bg-baby-pink/90 text-white text-lg px-8 py-3 rounded-soft shadow-soft"
          >
            Shop Now
            <ArrowRight className="ml-2 w-5 h-5" />
          </Button>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Featured Products</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Discover our most popular creations, loved by customers for their taste and artistry
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
            {featuredProducts.map((product) => (
              <Card 
                key={product.id} 
                className="group cursor-pointer hover:shadow-soft transition-all duration-300 hover:-translate-y-1"
                onClick={() => onNavigate('product', product.id)}
              >
                <div className="aspect-square overflow-hidden rounded-t-soft">
                  <ImageWithFallback
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <CardContent className="p-6">
                  <Badge className="mb-3 bg-warm-yellow text-gray-800">
                    {product.category}
                  </Badge>
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">
                    {product.name}
                  </h3>
                  <p className="text-2xl font-bold text-baby-pink">
                    Rs.{product.price}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
          
          <div className="text-center">
            <Button 
              variant="outline" 
              onClick={() => onNavigate('shop')}
              className="border-baby-pink text-baby-pink hover:bg-baby-pink hover:text-white"
            >
              View All Products
            </Button>
          </div>
        </div>
      </section>

      {/* Custom Cake Process */}
      <section className="py-16 bg-soft-grey">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Custom Cake Process</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              From concept to celebration - here's how we bring your vision to life
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {customSteps.map((step) => (
              <Card key={step.step} className="text-center p-8 bg-white hover:shadow-soft transition-shadow">
                <div className="text-4xl mb-4">{step.icon}</div>
                <div className="w-8 h-8 bg-baby-pink text-white rounded-full flex items-center justify-center mx-auto mb-4 text-sm font-bold">
                  {step.step}
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">
                  {step.title}
                </h3>
                <p className="text-gray-600">
                  {step.description}
                </p>
              </Card>
            ))}
          </div>
          
          <div className="text-center mt-12">
            <Button 
              onClick={() => onNavigate('custom-orders')}
              className="bg-baby-pink hover:bg-baby-pink/90 text-white"
            >
              Start Custom Order
            </Button>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="flex items-center justify-center w-12 h-12 bg-baby-pink/10 rounded-full mx-auto mb-4">
                <Users className="w-6 h-6 text-baby-pink" />
              </div>
              <div className="text-3xl font-bold text-gray-900 mb-2">5000+</div>
              <div className="text-gray-600">Happy Customers</div>
            </div>
            <div>
              <div className="flex items-center justify-center w-12 h-12 bg-baby-pink/10 rounded-full mx-auto mb-4">
                <Clock className="w-6 h-6 text-baby-pink" />
              </div>
              <div className="text-3xl font-bold text-gray-900 mb-2">5+</div>
              <div className="text-gray-600">Years Experience</div>
            </div>
            <div>
              <div className="flex items-center justify-center w-12 h-12 bg-baby-pink/10 rounded-full mx-auto mb-4">
                <Award className="w-6 h-6 text-baby-pink" />
              </div>
              <div className="text-3xl font-bold text-gray-900 mb-2">50+</div>
              <div className="text-gray-600">Custom Designs</div>
            </div>
            <div>
              <div className="flex items-center justify-center w-12 h-12 bg-baby-pink/10 rounded-full mx-auto mb-4">
                <Star className="w-6 h-6 text-baby-pink" />
              </div>
              <div className="text-3xl font-bold text-gray-900 mb-2">4.9</div>
              <div className="text-gray-600">Average Rating</div>
            </div>
          </div>
        </div>
      </section>

      {/* Customer Reviews */}
      <section className="py-16 bg-soft-grey">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">What Our Customers Say</h2>
            <p className="text-gray-600">
              Real reviews from real customers who love our creations
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {reviews.map((review) => (
              <Card key={review.id} className="p-6 bg-white">
                <div className="flex items-center mb-4">
                  <ImageWithFallback
                    src={review.avatar}
                    alt={review.name}
                    className="w-12 h-12 rounded-full object-cover mr-4"
                  />
                  <div>
                    <h4 className="font-semibold text-gray-900">{review.name}</h4>
                    <div className="flex items-center">
                      {[...Array(review.rating)].map((_, i) => (
                        <Star key={i} className="w-4 h-4 fill-warm-yellow text-warm-yellow" />
                      ))}
                    </div>
                  </div>
                </div>
                <p className="text-gray-600 italic">"{review.comment}"</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Social Media */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Follow Us on Instagram</h2>
          <p className="text-gray-600 mb-8">
            See our latest creations and behind-the-scenes moments
          </p>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="aspect-square bg-soft-grey rounded-soft overflow-hidden group cursor-pointer">
                <div className="w-full h-full bg-gradient-pastel flex items-center justify-center group-hover:scale-105 transition-transform">
                  <Instagram className="w-8 h-8 text-white opacity-70" />
                </div>
              </div>
            ))}
          </div>
          
          <Button variant="outline" className="border-baby-pink text-baby-pink hover:bg-baby-pink hover:text-white">
            <Instagram className="w-4 h-4 mr-2" />
            Follow @doughartbakers
          </Button>
        </div>
      </section>
    </div>
  );
};