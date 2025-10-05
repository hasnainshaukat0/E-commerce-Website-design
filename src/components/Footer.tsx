import React from 'react';
import { Heart, Instagram, Facebook, MessageCircle, MapPin, Phone, Mail } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-soft-grey mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center mb-4">
              <div className="w-8 h-8 bg-baby-pink rounded-full mr-3 flex items-center justify-center">
                <Heart className="w-4 h-4 text-white" />
              </div>
              <span className="text-xl font-semibold text-gray-900">
                Dough Art Bakers
              </span>
            </div>
            <p className="text-gray-600 mb-6 max-w-md">
              Turning your sweet dreams into art. We specialize in custom cakes, fresh pastries, 
              and artisanal baked goods that bring joy to every celebration.
            </p>
            <div className="flex space-x-4">
              <a 
                href="#" 
                className="w-10 h-10 bg-baby-pink rounded-full flex items-center justify-center hover:bg-opacity-80 transition-colors"
              >
                <Instagram className="w-5 h-5 text-white" />
              </a>
              <a 
                href="#" 
                className="w-10 h-10 bg-baby-pink rounded-full flex items-center justify-center hover:bg-opacity-80 transition-colors"
              >
                <Facebook className="w-5 h-5 text-white" />
              </a>
              <a 
                href="#" 
                className="w-10 h-10 bg-baby-pink rounded-full flex items-center justify-center hover:bg-opacity-80 transition-colors"
              >
                <MessageCircle className="w-5 h-5 text-white" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Quick Links</h3>
            <ul className="space-y-3">
              <li><a href="#" className="text-gray-600 hover:text-baby-pink transition-colors">Shop All</a></li>
              <li><a href="#" className="text-gray-600 hover:text-baby-pink transition-colors">Custom Cakes</a></li>
              <li><a href="#" className="text-gray-600 hover:text-baby-pink transition-colors">Gift Cards</a></li>
              <li><a href="#" className="text-gray-600 hover:text-baby-pink transition-colors">Delivery Info</a></li>
              <li><a href="#" className="text-gray-600 hover:text-baby-pink transition-colors">FAQs</a></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Contact Us</h3>
            <div className="space-y-3">
              <div className="flex items-center text-gray-600">
                <MapPin className="w-4 h-4 mr-2" />
                <span className="text-sm">123 Baker Street, Sweet City</span>
              </div>
              <div className="flex items-center text-gray-600">
                <Phone className="w-4 h-4 mr-2" />
                <span className="text-sm">(555) 123-CAKE</span>
              </div>
              <div className="flex items-center text-gray-600">
                <Mail className="w-4 h-4 mr-2" />
                <span className="text-sm">hello@doughartbakers.com</span>
              </div>
            </div>
            <div className="mt-4">
              <p className="text-sm text-gray-600">
                <strong>Hours:</strong><br />
                Mon-Sat: 7:00 AM - 8:00 PM<br />
                Sunday: 8:00 AM - 6:00 PM
              </p>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-300 mt-8 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-gray-600 text-sm">
            © 2024 Dough Art Bakers. All rights reserved.
          </p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <a href="#" className="text-sm text-gray-600 hover:text-baby-pink transition-colors">
              Privacy Policy
            </a>
            <a href="#" className="text-sm text-gray-600 hover:text-baby-pink transition-colors">
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};