import React, { useState } from 'react';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Textarea } from '../ui/textarea';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Badge } from '../ui/badge';
import { MapPin, Phone, Mail, Clock, Instagram, Facebook, MessageCircle, Send } from 'lucide-react';

interface ContactProps {
  onNavigate: (page: string) => void;
}

export const Contact: React.FC<ContactProps> = ({ onNavigate }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  });

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // In a real app, this would submit the form to a backend
    console.log('Contact form submitted:', formData);
    alert('Thank you for your message! We will get back to you within 24 hours.');
    setFormData({ name: '', email: '', phone: '', subject: '', message: '' });
  };

  const contactInfo = [
    {
      icon: <MapPin className="w-5 h-5" />,
      title: 'Visit Our Bakery',
      details: ['123 Baker Street', 'Sweet City, SC 12345'],
      action: 'Get Directions'
    },
    {
      icon: <Phone className="w-5 h-5" />,
      title: 'Call Us',
      details: ['(555) 123-CAKE', '(555) 123-2253'],
      action: 'Call Now'
    },
    {
      icon: <Mail className="w-5 h-5" />,
      title: 'Email Us',
      details: ['hello@doughartbakers.com', 'orders@doughartbakers.com'],
      action: 'Send Email'
    },
    {
      icon: <Clock className="w-5 h-5" />,
      title: 'Business Hours',
      details: ['Mon-Sat: 7:00 AM - 8:00 PM', 'Sunday: 8:00 AM - 6:00 PM'],
      action: 'View Calendar'
    }
  ];

  const socialLinks = [
    {
      platform: 'Instagram',
      icon: <Instagram className="w-5 h-5" />,
      handle: '@doughartbakers',
      color: 'bg-pink-500',
      description: 'See our latest creations'
    },
    {
      platform: 'Facebook',
      icon: <Facebook className="w-5 h-5" />,
      handle: 'Dough Art Bakers',
      color: 'bg-blue-600',
      description: 'Join our community'
    },
    {
      platform: 'WhatsApp',
      icon: <MessageCircle className="w-5 h-5" />,
      handle: 'Quick Orders',
      color: 'bg-green-500',
      description: 'Fast responses for orders'
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-4">Contact Us</h1>
          <p className="text-gray-600">
            We'd love to hear from you! Reach out for custom orders, questions, or just to say hello.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Contact Form */}
          <div className="lg:col-span-2">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Send className="w-5 h-5 text-baby-pink" />
                  Send us a Message
                </CardTitle>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Full Name *
                      </label>
                      <Input
                        required
                        value={formData.name}
                        onChange={(e) => handleInputChange('name', e.target.value)}
                        placeholder="Your full name"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Email Address *
                      </label>
                      <Input
                        required
                        type="email"
                        value={formData.email}
                        onChange={(e) => handleInputChange('email', e.target.value)}
                        placeholder="your.email@example.com"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Phone Number
                      </label>
                      <Input
                        type="tel"
                        value={formData.phone}
                        onChange={(e) => handleInputChange('phone', e.target.value)}
                        placeholder="(555) 123-4567"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Subject *
                      </label>
                      <select
                        required
                        value={formData.subject}
                        onChange={(e) => handleInputChange('subject', e.target.value)}
                        className="w-full border border-gray-300 rounded-md px-3 py-2"
                      >
                        <option value="">Select a subject</option>
                        <option value="custom-order">Custom Order Inquiry</option>
                        <option value="general-question">General Question</option>
                        <option value="catering">Catering Services</option>
                        <option value="feedback">Feedback</option>
                        <option value="wholesale">Wholesale Inquiry</option>
                        <option value="other">Other</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Message *
                    </label>
                    <Textarea
                      required
                      value={formData.message}
                      onChange={(e) => handleInputChange('message', e.target.value)}
                      placeholder="Tell us how we can help you..."
                      rows={5}
                    />
                  </div>

                  <Button type="submit" className="w-full bg-baby-pink hover:bg-baby-pink/90 text-white">
                    <Send className="w-4 h-4 mr-2" />
                    Send Message
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>

          {/* Contact Information */}
          <div className="space-y-6">
            {/* Contact Details */}
            <div className="grid grid-cols-1 gap-4">
              {contactInfo.map((info, index) => (
                <Card key={index} className="hover:shadow-soft transition-shadow">
                  <CardContent className="p-4">
                    <div className="flex items-start space-x-3">
                      <div className="w-10 h-10 bg-baby-pink/10 rounded-full flex items-center justify-center text-baby-pink flex-shrink-0">
                        {info.icon}
                      </div>
                      <div className="flex-1">
                        <h3 className="font-semibold text-gray-900 mb-1">
                          {info.title}
                        </h3>
                        {info.details.map((detail, detailIndex) => (
                          <p key={detailIndex} className="text-sm text-gray-600">
                            {detail}
                          </p>
                        ))}
                        <Button variant="link" className="p-0 h-auto text-baby-pink text-sm mt-1">
                          {info.action}
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Social Media */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Connect With Us</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {socialLinks.map((social, index) => (
                  <div key={index} className="flex items-center space-x-3 p-3 rounded-lg hover:bg-gray-50 transition-colors cursor-pointer">
                    <div className={`w-10 h-10 ${social.color} rounded-full flex items-center justify-center text-white flex-shrink-0`}>
                      {social.icon}
                    </div>
                    <div className="flex-1">
                      <p className="font-medium text-gray-900">{social.platform}</p>
                      <p className="text-sm text-gray-600">{social.handle}</p>
                      <p className="text-xs text-gray-500">{social.description}</p>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* Quick Response Notice */}
            <Card className="bg-warm-yellow/20">
              <CardContent className="p-4 text-center">
                <Clock className="w-8 h-8 text-gray-700 mx-auto mb-2" />
                <h3 className="font-semibold text-gray-900 mb-2">Quick Response</h3>
                <p className="text-sm text-gray-700 mb-3">
                  We typically respond to messages within 4 hours during business hours.
                </p>
                <Badge className="bg-baby-pink text-white">
                  Average response: 2 hours
                </Badge>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Map Section */}
        <div className="mt-12">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <MapPin className="w-5 h-5 text-baby-pink" />
                Find Our Bakery
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">Visit Us In-Store</h3>
                  <div className="space-y-3 text-gray-600">
                    <p>
                      Come visit our beautiful bakery in the heart of Sweet City! 
                      You can see our bakers at work, smell the fresh bread, and 
                      browse our daily selection of pastries and cakes.
                    </p>
                    <div className="flex items-start space-x-2">
                      <MapPin className="w-4 h-4 text-baby-pink mt-1 flex-shrink-0" />
                      <div>
                        <p className="font-medium">123 Baker Street</p>
                        <p>Sweet City, SC 12345</p>
                      </div>
                    </div>
                    <div className="flex items-start space-x-2">
                      <Clock className="w-4 h-4 text-baby-pink mt-1 flex-shrink-0" />
                      <div>
                        <p className="font-medium">Store Hours:</p>
                        <p>Monday - Saturday: 7:00 AM - 8:00 PM</p>
                        <p>Sunday: 8:00 AM - 6:00 PM</p>
                      </div>
                    </div>
                  </div>
                  <Button className="mt-4 bg-baby-pink hover:bg-baby-pink/90 text-white">
                    Get Directions
                  </Button>
                </div>
                <div className="bg-soft-grey rounded-lg h-64 flex items-center justify-center">
                  <div className="text-center text-gray-500">
                    <MapPin className="w-12 h-12 mx-auto mb-2" />
                    <p>Interactive Map</p>
                    <p className="text-sm">Google Maps Integration</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* FAQ Section */}
        <div className="mt-12">
          <Card>
            <CardHeader>
              <CardTitle>Frequently Asked Questions</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-2">
                      How far in advance should I order a custom cake?
                    </h4>
                    <p className="text-sm text-gray-600">
                      We recommend ordering at least 1 week in advance for custom cakes. 
                      Rush orders may be available for an additional fee.
                    </p>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-2">
                      Do you offer delivery?
                    </h4>
                    <p className="text-sm text-gray-600">
                      Yes! We offer local delivery within 15 miles of our bakery. 
                      Delivery fees vary based on distance and order size.
                    </p>
                  </div>
                </div>
                <div className="space-y-4">
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-2">
                      Can you accommodate dietary restrictions?
                    </h4>
                    <p className="text-sm text-gray-600">
                      Absolutely! We offer gluten-free, vegan, and sugar-free options. 
                      Please mention any dietary needs when placing your order.
                    </p>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-2">
                      What payment methods do you accept?
                    </h4>
                    <p className="text-sm text-gray-600">
                      We accept all major credit cards, cash, and offer payment plans 
                      for large custom orders over Rs.200.
                    </p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};