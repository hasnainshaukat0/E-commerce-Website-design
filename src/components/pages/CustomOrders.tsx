import React, { useState } from 'react';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Textarea } from '../ui/textarea';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Badge } from '../ui/badge';
import { Checkbox } from '../ui/checkbox';
import { Upload, Camera, Users, Package, CheckCircle, Star } from 'lucide-react';
import { ImageWithFallback } from '../figma/ImageWithFallback';

interface CustomOrdersProps {
  onNavigate: (page: string) => void;
}

export const CustomOrders: React.FC<CustomOrdersProps> = ({ onNavigate }) => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    address: '',
    eventDate: '',
    eventType: '',
    guestCount: '',
    cakeSize: '',
    flavors: '',
    message: '',
    teamSetup: false,
    urgentOrder: false
  });

  const [uploadedFiles, setUploadedFiles] = useState<string[]>([]);

  const sampleDesigns = [
    {
      id: '1',
      name: 'Elegant Wedding Cake',
      image: 'https://images.unsplash.com/photo-1608227213252-29e2561b9f06?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiZWF1dGlmdWwlMjBkZWNvcmF0ZWQlMjBjYWtlJTIwYmFrZXJ5fGVufDF8fHx8MTc1ODE4NzM4Mnww&ixlib=rb-4.1.0&q=80&w=1080',
      category: 'Wedding',
      description: 'Three-tier white cake with pink roses'
    },
    {
      id: '2',
      name: 'Birthday Celebration',
      image: 'https://images.unsplash.com/photo-1748876346101-80a284d3be3d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjdXBjYWtlcyUyMHBhc3RyaWVzJTIwYmFrZXJ5fGVufDF8fHx8MTc1ODE4NzM4NXww&ixlib=rb-4.1.0&q=80&w=1080',
      category: 'Birthday',
      description: 'Colorful themed birthday cake'
    },
    {
      id: '3',
      name: 'Corporate Event',
      image: 'https://images.unsplash.com/photo-1698614082640-0c8951ffa057?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb29raWVzJTIwYXNzb3J0ZWQlMjBiYWtlcnl8ZW58MXx8fHwxNzU4MTg3MzkxfDA&ixlib=rb-4.1.0&q=80&w=1080',
      category: 'Corporate',
      description: 'Professional design with company logo'
    },
    {
      id: '4',
      name: 'Anniversary Special',
      image: 'https://images.unsplash.com/photo-1734988869220-7770202e4bae?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtdWZmaW5zJTIwYmFrZXJ5JTIwZnJlc2h8ZW58MXx8fHwxNzU4MTg3Mzk3fDA&ixlib=rb-4.1.0&q=80&w=1080',
      category: 'Anniversary',
      description: 'Romantic heart-shaped design'
    }
  ];

  const handleInputChange = (field: string, value: string | boolean) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = event.target.files;
    if (files) {
      // In a real app, you'd upload these files to a server
      const fileNames = Array.from(files).map(file => file.name);
      setUploadedFiles(prev => [...prev, ...fileNames]);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // In a real app, this would submit the form to a backend
    console.log('Custom order submitted:', formData, uploadedFiles);
    alert('Custom order request submitted! We will contact you within 24 hours.');
  };

  const teamSetupPrice = formData.teamSetup ? 150 : 0;
  const urgentOrderPrice = formData.urgentOrder ? 50 : 0;
  const basePrice = 75; // Base custom cake price

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-4">Custom Orders</h1>
          <p className="text-gray-600">
            Let us create the perfect cake for your special occasion. Share your vision and we'll bring it to life!
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Order Form */}
          <div className="lg:col-span-2">
            <Card>
              <CardHeader>
                <CardTitle>Custom Order Request</CardTitle>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-6">
                  {/* Personal Information */}
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-4">Contact Information</h3>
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
                          Phone Number *
                        </label>
                        <Input
                          required
                          type="tel"
                          value={formData.phone}
                          onChange={(e) => handleInputChange('phone', e.target.value)}
                          placeholder="(555) 123-4567"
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
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Delivery Address
                        </label>
                        <Input
                          value={formData.address}
                          onChange={(e) => handleInputChange('address', e.target.value)}
                          placeholder="Street address, city, state"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Event Details */}
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-4">Event Details</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Event Date *
                        </label>
                        <Input
                          required
                          type="date"
                          value={formData.eventDate}
                          onChange={(e) => handleInputChange('eventDate', e.target.value)}
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Event Type *
                        </label>
                        <select
                          required
                          value={formData.eventType}
                          onChange={(e) => handleInputChange('eventType', e.target.value)}
                          className="w-full border border-gray-300 rounded-md px-3 py-2"
                        >
                          <option value="">Select event type</option>
                          <option value="birthday">Birthday</option>
                          <option value="wedding">Wedding</option>
                          <option value="anniversary">Anniversary</option>
                          <option value="graduation">Graduation</option>
                          <option value="corporate">Corporate Event</option>
                          <option value="baby-shower">Baby Shower</option>
                          <option value="other">Other</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Number of Guests
                        </label>
                        <Input
                          type="number"
                          value={formData.guestCount}
                          onChange={(e) => handleInputChange('guestCount', e.target.value)}
                          placeholder="How many people will the cake serve?"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Preferred Cake Size
                        </label>
                        <select
                          value={formData.cakeSize}
                          onChange={(e) => handleInputChange('cakeSize', e.target.value)}
                          className="w-full border border-gray-300 rounded-md px-3 py-2"
                        >
                          <option value="">Select size</option>
                          <option value="small">Small (6-8 inches, 8-12 servings)</option>
                          <option value="medium">Medium (10-12 inches, 15-25 servings)</option>
                          <option value="large">Large (14-16 inches, 30-50 servings)</option>
                          <option value="multi-tier">Multi-tier (50+ servings)</option>
                        </select>
                      </div>
                    </div>
                  </div>

                  {/* Cake Details */}
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-4">Cake Preferences</h3>
                    <div className="space-y-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Preferred Flavors
                        </label>
                        <Input
                          value={formData.flavors}
                          onChange={(e) => handleInputChange('flavors', e.target.value)}
                          placeholder="e.g., Vanilla sponge with strawberry filling, chocolate ganache"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Special Instructions & Design Ideas
                        </label>
                        <Textarea
                          value={formData.message}
                          onChange={(e) => handleInputChange('message', e.target.value)}
                          placeholder="Describe your vision, color preferences, themes, text to include, or any special requirements..."
                          rows={5}
                        />
                      </div>
                    </div>
                  </div>

                  {/* File Upload */}
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-4">
                      Inspiration Images (Optional)
                    </h3>
                    <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
                      <input
                        type="file"
                        multiple
                        accept="image/*"
                        onChange={handleFileUpload}
                        className="hidden"
                        id="file-upload"
                      />
                      <label htmlFor="file-upload" className="cursor-pointer">
                        <Upload className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                        <p className="text-gray-600 mb-2">
                          Upload reference images to help us understand your vision
                        </p>
                        <Button type="button" variant="outline">
                          <Camera className="w-4 h-4 mr-2" />
                          Choose Files
                        </Button>
                      </label>
                    </div>
                    {uploadedFiles.length > 0 && (
                      <div className="mt-4">
                        <h4 className="text-sm font-medium text-gray-700 mb-2">Uploaded Files:</h4>
                        <div className="space-y-1">
                          {uploadedFiles.map((file, index) => (
                            <div key={index} className="flex items-center text-sm text-gray-600">
                              <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
                              {file}
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Add-ons */}
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-4">Add-on Services</h3>
                    <div className="space-y-4">
                      <div className="flex items-start space-x-3">
                        <Checkbox
                          id="team-setup"
                          checked={formData.teamSetup}
                          onCheckedChange={(checked) => handleInputChange('teamSetup', checked as boolean)}
                        />
                        <div>
                          <label htmlFor="team-setup" className="text-sm font-medium text-gray-700 cursor-pointer">
                            Team + Cake Full Setup (+Rs.150)
                          </label>
                          <p className="text-sm text-gray-600">
                            Our team will deliver and set up your cake with professional cake stands, table linens, and decorative setup
                          </p>
                        </div>
                      </div>
                      <div className="flex items-start space-x-3">
                        <Checkbox
                          id="urgent-order"
                          checked={formData.urgentOrder}
                          onCheckedChange={(checked) => handleInputChange('urgentOrder', checked as boolean)}
                        />
                        <div>
                          <label htmlFor="urgent-order" className="text-sm font-medium text-gray-700 cursor-pointer">
                            Rush Order - Less than 48 hours (+Rs.50)
                          </label>
                          <p className="text-sm text-gray-600">
                            For orders needed within 48 hours (subject to availability)
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>

                  <Button type="submit" className="w-full bg-baby-pink hover:bg-baby-pink/90 text-white">
                    Submit Custom Order Request
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Order Summary */}
            <Card>
              <CardHeader>
                <CardTitle>Estimated Pricing</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span>Base Custom Cake</span>
                    <span>${basePrice}</span>
                  </div>
                  {formData.teamSetup && (
                    <div className="flex justify-between text-baby-pink">
                      <span>Team Setup Service</span>
                      <span>+${teamSetupPrice}</span>
                    </div>
                  )}
                  {formData.urgentOrder && (
                    <div className="flex justify-between text-baby-pink">
                      <span>Rush Order Fee</span>
                      <span>+${urgentOrderPrice}</span>
                    </div>
                  )}
                  <div className="border-t pt-3">
                    <div className="flex justify-between font-semibold">
                      <span>Estimated Total</span>
                      <span className="text-baby-pink">
                        ${basePrice + teamSetupPrice + urgentOrderPrice}
                      </span>
                    </div>
                  </div>
                  <p className="text-xs text-gray-600">
                    * Final pricing will be confirmed based on design complexity and size
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* Process Timeline */}
            <Card>
              <CardHeader>
                <CardTitle>Our Process</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-start space-x-3">
                    <div className="w-6 h-6 bg-baby-pink text-white rounded-full flex items-center justify-center text-xs font-bold">
                      1
                    </div>
                    <div>
                      <p className="font-medium text-sm">Submit Request</p>
                      <p className="text-xs text-gray-600">Fill out the form with your details</p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-3">
                    <div className="w-6 h-6 bg-baby-pink text-white rounded-full flex items-center justify-center text-xs font-bold">
                      2
                    </div>
                    <div>
                      <p className="font-medium text-sm">Consultation</p>
                      <p className="text-xs text-gray-600">We'll call within 24 hours to discuss</p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-3">
                    <div className="w-6 h-6 bg-baby-pink text-white rounded-full flex items-center justify-center text-xs font-bold">
                      3
                    </div>
                    <div>
                      <p className="font-medium text-sm">Design & Quote</p>
                      <p className="text-xs text-gray-600">Receive design mockup and final pricing</p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-3">
                    <div className="w-6 h-6 bg-baby-pink text-white rounded-full flex items-center justify-center text-xs font-bold">
                      4
                    </div>
                    <div>
                      <p className="font-medium text-sm">Creation & Delivery</p>
                      <p className="text-xs text-gray-600">Your cake is crafted and delivered fresh</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Sample Designs Gallery */}
        <div className="mt-16">
          <div className="text-center mb-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Design Inspiration</h2>
            <p className="text-gray-600">
              Browse our previous custom creations to spark your imagination
            </p>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {sampleDesigns.map((design) => (
              <Card key={design.id} className="group cursor-pointer hover:shadow-soft transition-all duration-300">
                <div className="aspect-square overflow-hidden rounded-t-soft">
                  <ImageWithFallback
                    src={design.image}
                    alt={design.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <CardContent className="p-4">
                  <Badge className="mb-2 bg-warm-yellow text-gray-800">
                    {design.category}
                  </Badge>
                  <h3 className="font-semibold text-gray-900 mb-2">{design.name}</h3>
                  <p className="text-sm text-gray-600">{design.description}</p>
                  <div className="flex items-center mt-2">
                    <Star className="w-4 h-4 fill-warm-yellow text-warm-yellow mr-1" />
                    <span className="text-xs text-gray-600">Customer Favorite</span>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};