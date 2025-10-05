import React from 'react';
import { Card, CardContent } from '../ui/card';
import { Badge } from '../ui/badge';
import { Heart, Users, Award, Clock } from 'lucide-react';
import { ImageWithFallback } from '../figma/ImageWithFallback';

interface AboutProps {
  onNavigate: (page: string) => void;
}

export const About: React.FC<AboutProps> = ({ onNavigate }) => {
  const teamMembers = [
    {
      id: '1',
      name: 'Sarah Martinez',
      role: 'Head Baker & Founder',
      image: 'https://images.unsplash.com/photo-1578366941741-9e517759c620?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNiYWtlcnklMjB0ZWFtJTIwY2hlZiUyMGhhcHB5fGVufDF8fHx8MTc1ODE4NzM5NHww&ixlib=rb-4.1.0&q=80&w=1080',
      bio: 'With 15 years of experience in artisanal baking, Sarah founded Dough Art Bakers to bring artistic expression to every celebration.'
    },
    {
      id: '2',
      name: 'Marcus Chen',
      role: 'Pastry Chef',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400',
      bio: 'Marcus specializes in delicate pastries and innovative flavor combinations that surprise and delight our customers.'
    },
    {
      id: '3',
      name: 'Elena Rodriguez',
      role: 'Cake Decorator',
      image: 'https://images.unsplash.com/photo-1494790108755-2616b612b378?w=400',
      bio: 'Elena\'s artistic background brings stunning visual designs to life, making every cake a true work of art.'
    },
    {
      id: '4',
      name: 'David Thompson',
      role: 'Bread Specialist',
      image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400',
      bio: 'David crafts our artisanal breads using traditional techniques and the finest organic ingredients.'
    }
  ];

  const values = [
    {
      icon: <Heart className="w-6 h-6" />,
      title: 'Passion for Quality',
      description: 'Every item is made with premium ingredients and attention to detail that you can taste in every bite.'
    },
    {
      icon: <Users className="w-6 h-6" />,
      title: 'Customer-Focused',
      description: 'We listen to your dreams and work closely with you to create exactly what you envision.'
    },
    {
      icon: <Award className="w-6 h-6" />,
      title: 'Artisanal Craftsmanship',
      description: 'Our bakers are artists who combine traditional techniques with creative innovation.'
    },
    {
      icon: <Clock className="w-6 h-6" />,
      title: 'Fresh Daily',
      description: 'Everything is baked fresh daily to ensure the highest quality and taste.'
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="relative h-[50vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <ImageWithFallback
            src="https://images.unsplash.com/photo-1578366941741-9e517759c620?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNiYWtlcnklMjB0ZWFtJTIwY2hlZiUyMGhhcHB5fGVufDF8fHx8MTc1ODE4NzM5NHww&ixlib=rb-4.1.0&q=80&w=1080"
            alt="Happy bakery team"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/40"></div>
        </div>
        
        <div className="relative z-10 text-center max-w-3xl mx-auto px-4">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">
            About Dough Art Bakers
          </h1>
          <p className="text-xl text-white/90">
            Where passion meets perfection, and every creation tells a story
          </p>
        </div>
      </section>

      {/* Brand Story */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <Badge className="mb-4 bg-baby-pink text-white">Our Story</Badge>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">
                Turning Sweet Dreams into Art
              </h2>
              <div className="space-y-4 text-gray-600">
                <p>
                  Founded in 2019 by Sarah Martinez, Dough Art Bakers began as a small home bakery 
                  with a big dream: to create not just delicious baked goods, but edible works of art 
                  that bring joy to life's most precious moments.
                </p>
                <p>
                  What started as a passion project quickly grew into a beloved local institution. 
                  Sarah's commitment to using only the finest ingredients, combined with her team's 
                  artistic vision, has made Dough Art Bakers the go-to destination for custom cakes, 
                  fresh pastries, and artisanal breads.
                </p>
                <p>
                  Today, we're proud to serve our community with the same dedication to quality, 
                  creativity, and customer satisfaction that inspired our founding. Every cake we create, 
                  every pastry we bake, and every smile we bring to our customers' faces is a testament 
                  to our mission: making life sweeter, one creation at a time.
                </p>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-4">
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1608227213252-29e2561b9f06?w=300"
                  alt="Beautiful cake"
                  className="w-full h-48 object-cover rounded-soft shadow-soft"
                />
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1744217083335-8b57ec3826ac?w=300"
                  alt="Fresh bread"
                  className="w-full h-32 object-cover rounded-soft shadow-soft"
                />
              </div>
              <div className="space-y-4 pt-8">
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1698614082640-0c8951ffa057?w=300"
                  alt="Assorted cookies"
                  className="w-full h-32 object-cover rounded-soft shadow-soft"
                />
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1748876346101-80a284d3be3d?w=300"
                  alt="Cupcakes"
                  className="w-full h-48 object-cover rounded-soft shadow-soft"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-16 bg-soft-grey">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Our Values</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              These core principles guide everything we do, from the ingredients we choose 
              to the way we serve our customers
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <Card key={index} className="text-center p-6 bg-white hover:shadow-soft transition-shadow">
                <div className="w-12 h-12 bg-baby-pink/10 rounded-full flex items-center justify-center mx-auto mb-4 text-baby-pink">
                  {value.icon}
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-3">
                  {value.title}
                </h3>
                <p className="text-gray-600 text-sm">
                  {value.description}
                </p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Meet Our Team</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Our talented team of bakers, decorators, and pastry chefs who bring passion 
              and expertise to every creation
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {teamMembers.map((member) => (
              <Card key={member.id} className="overflow-hidden hover:shadow-soft transition-shadow">
                <div className="aspect-square overflow-hidden">
                  <ImageWithFallback
                    src={member.image}
                    alt={member.name}
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <CardContent className="p-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-1">
                    {member.name}
                  </h3>
                  <Badge className="mb-3 bg-warm-yellow text-gray-800 text-xs">
                    {member.role}
                  </Badge>
                  <p className="text-sm text-gray-600">
                    {member.bio}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Mission Statement */}
      <section className="py-16 bg-baby-pink">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-white mb-6">Our Mission</h2>
          <p className="text-xl text-white/90 mb-8 leading-relaxed">
            "To create extraordinary baked goods that not only taste amazing but also serve as 
            centerpieces for life's most important moments. We believe that every celebration 
            deserves something special, and we're honored to be part of your story."
          </p>
          <div className="flex items-center justify-center space-x-2">
            <Heart className="w-6 h-6 text-white" />
            <span className="text-white font-medium">Sarah Martinez, Founder</span>
          </div>
        </div>
      </section>

      {/* Awards & Recognition */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Awards & Recognition</h2>
            <p className="text-gray-600">
              We're honored to be recognized by our community and industry peers
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div className="p-6">
              <div className="w-16 h-16 bg-warm-yellow/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <Award className="w-8 h-8 text-warm-yellow" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                Best Local Bakery 2023
              </h3>
              <p className="text-gray-600 text-sm">
                Sweet City Magazine Readers' Choice
              </p>
            </div>
            <div className="p-6">
              <div className="w-16 h-16 bg-baby-pink/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="w-8 h-8 text-baby-pink" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                Customer Choice Award
              </h3>
              <p className="text-gray-600 text-sm">
                Local Business Excellence 2022
              </p>
            </div>
            <div className="p-6">
              <div className="w-16 h-16 bg-warm-yellow/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <Heart className="w-8 h-8 text-warm-yellow" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                Community Impact Award
              </h3>
              <p className="text-gray-600 text-sm">
                Chamber of Commerce 2022
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};