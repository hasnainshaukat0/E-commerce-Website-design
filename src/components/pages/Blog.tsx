import React, { useState } from 'react';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Card, CardContent } from '../ui/card';
import { Badge } from '../ui/badge';
import { Search, Calendar, User, ArrowRight, BookOpen, TrendingUp } from 'lucide-react';
import { ImageWithFallback } from '../figma/ImageWithFallback';

interface BlogProps {
  onNavigate: (page: string) => void;
}

export const Blog: React.FC<BlogProps> = ({ onNavigate }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');

  const categories = ['All', 'Baking Tips', 'Cake Trends', 'Celebration Ideas', 'Behind the Scenes', 'Recipes'];

  const blogPosts = [
    {
      id: '1',
      title: '10 Essential Tips for Perfect Cake Decorating at Home',
      excerpt: 'Master the art of cake decorating with these professional tips that will transform your homemade cakes into stunning centerpieces.',
      image: 'https://images.unsplash.com/photo-1608227213252-29e2561b9f06?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiZWF1dGlmdWwlMjBkZWNvcmF0ZWQlMjBjYWtlJTIwYmFrZXJ5fGVufDF8fHx8MTc1ODE4NzM4Mnww&ixlib=rb-4.1.0&q=80&w=1080',
      category: 'Baking Tips',
      author: 'Sarah Martinez',
      date: '2024-01-15',
      readTime: '5 min read',
      isFeatured: true
    },
    {
      id: '2',
      title: 'Wedding Cake Trends for 2024: What Couples Are Loving',
      excerpt: 'Discover the hottest wedding cake trends this year, from minimalist designs to bold color palettes that make a statement.',
      image: 'https://images.unsplash.com/photo-1748876346101-80a284d3be3d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjdXBjYWtlcyUyMHBhc3RyaWVzJTIwYmFrZXJ5fGVufDF8fHx8MTc1ODE4NzM4NXww&ixlib=rb-4.1.0&q=80&w=1080',
      category: 'Cake Trends',
      author: 'Elena Rodriguez',
      date: '2024-01-12',
      readTime: '7 min read',
      isFeatured: false
    },
    {
      id: '3',
      title: 'Creative Birthday Party Ideas That Will Wow Your Guests',
      excerpt: 'From themed decorations to show-stopping cakes, here are creative ideas to make your next birthday celebration unforgettable.',
      image: 'https://images.unsplash.com/photo-1734988869220-7770202e4bae?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtdWZmaW5zJTIwYmFrZXJ5JTIwZnJlc2h8ZW58MXx8fHwxNzU4MTg3Mzk3fDA&ixlib=rb-4.1.0&q=80&w=1080',
      category: 'Celebration Ideas',
      author: 'Marcus Chen',
      date: '2024-01-10',
      readTime: '6 min read',
      isFeatured: true
    },
    {
      id: '4',
      title: 'Behind the Scenes: A Day in the Life at Dough Art Bakers',
      excerpt: 'Take a peek behind the curtain and see what goes into creating our daily selection of fresh baked goods.',
      image: 'https://images.unsplash.com/photo-1578366941741-9e517759c620?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNiYWtlcnklMjB0ZWFtJTIwY2hlZiUyMGhhcHB5fGVufDF8fHx8MTc1ODE4NzM5NHww&ixlib=rb-4.1.0&q=80&w=1080',
      category: 'Behind the Scenes',
      author: 'David Thompson',
      date: '2024-01-08',
      readTime: '4 min read',
      isFeatured: false
    },
    {
      id: '5',
      title: 'Gluten-Free Baking: Delicious Options for Every Diet',
      excerpt: 'Explore our range of gluten-free treats that prove you don\'t have to compromise on taste for dietary needs.',
      image: 'https://images.unsplash.com/photo-1744217083335-8b57ec3826ac?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmcmVzaCUyMGJyZWFkJTIwYmFrZXJ5JTIwYXJ0aXNhbnxlbnwxfHx8fDE3NTgxODczODh8MA&ixlib=rb-4.1.0&q=80&w=1080',
      category: 'Baking Tips',
      author: 'Sarah Martinez',
      date: '2024-01-05',
      readTime: '8 min read',
      isFeatured: false
    },
    {
      id: '6',
      title: 'Grandmother\'s Secret Cookie Recipe: Now Yours to Try',
      excerpt: 'We\'re sharing one of our most requested recipes - our founder\'s grandmother\'s chocolate chip cookies.',
      image: 'https://images.unsplash.com/photo-1698614082640-0c8951ffa057?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb29raWVzJTIwYXNzb3J0ZWQlMjBiYWtlcnl8ZW58MXx8fHwxNzU4MTg3MzkxfDA&ixlib=rb-4.1.0&q=80&w=1080',
      category: 'Recipes',
      author: 'Sarah Martinez',
      date: '2024-01-03',
      readTime: '3 min read',
      isFeatured: false
    }
  ];

  const filteredPosts = blogPosts.filter(post => 
    (selectedCategory === 'All' || post.category === selectedCategory) &&
    (searchQuery === '' || 
     post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
     post.excerpt.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  const featuredPosts = blogPosts.filter(post => post.isFeatured);

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric' 
    });
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-4">Our Blog</h1>
          <p className="text-gray-600">
            Baking tips, celebration ideas, and behind-the-scenes stories from our kitchen to yours
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Featured Posts */}
        {featuredPosts.length > 0 && (
          <section className="mb-12">
            <div className="flex items-center mb-6">
              <TrendingUp className="w-5 h-5 text-baby-pink mr-2" />
              <h2 className="text-2xl font-bold text-gray-900">Featured Posts</h2>
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {featuredPosts.map((post) => (
                <Card key={post.id} className="overflow-hidden hover:shadow-soft transition-all duration-300 cursor-pointer group">
                  <div className="aspect-video overflow-hidden">
                    <ImageWithFallback
                      src={post.image}
                      alt={post.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between mb-3">
                      <Badge className="bg-baby-pink text-white">Featured</Badge>
                      <span className="text-sm text-gray-500">{post.readTime}</span>
                    </div>
                    <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-baby-pink transition-colors">
                      {post.title}
                    </h3>
                    <p className="text-gray-600 mb-4 line-clamp-2">
                      {post.excerpt}
                    </p>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center text-sm text-gray-500">
                        <User className="w-4 h-4 mr-1" />
                        <span className="mr-3">{post.author}</span>
                        <Calendar className="w-4 h-4 mr-1" />
                        <span>{formatDate(post.date)}</span>
                      </div>
                      <Button variant="link" className="p-0 text-baby-pink hover:text-baby-pink/80">
                        Read More <ArrowRight className="w-4 h-4 ml-1" />
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </section>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Sidebar */}
          <div className="lg:col-span-1 space-y-6">
            {/* Search */}
            <Card>
              <CardContent className="p-4">
                <div className="relative">
                  <Search className="absolute left-3 top-3 w-4 h-4 text-gray-400" />
                  <Input
                    placeholder="Search articles..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-10"
                  />
                </div>
              </CardContent>
            </Card>

            {/* Categories */}
            <Card>
              <CardContent className="p-4">
                <h3 className="font-semibold text-gray-900 mb-4 flex items-center">
                  <BookOpen className="w-4 h-4 mr-2" />
                  Categories
                </h3>
                <div className="space-y-2">
                  {categories.map((category) => (
                    <button
                      key={category}
                      onClick={() => setSelectedCategory(category)}
                      className={`block w-full text-left px-3 py-2 rounded-md text-sm transition-colors ${
                        selectedCategory === category
                          ? 'bg-baby-pink text-white'
                          : 'text-gray-700 hover:bg-gray-100'
                      }`}
                    >
                      {category}
                    </button>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Newsletter Signup */}
            <Card className="bg-gradient-pastel">
              <CardContent className="p-4 text-center">
                <h3 className="font-semibold text-white mb-2">Stay Updated</h3>
                <p className="text-sm text-white/90 mb-4">
                  Get the latest baking tips and recipes delivered to your inbox!
                </p>
                <div className="space-y-3">
                  <Input 
                    placeholder="Your email address" 
                    className="bg-white/20 border-white/30 text-white placeholder:text-white/70"
                  />
                  <Button className="w-full bg-white text-gray-800 hover:bg-white/90">
                    Subscribe
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Popular Tags */}
            <Card>
              <CardContent className="p-4">
                <h3 className="font-semibold text-gray-900 mb-4">Popular Tags</h3>
                <div className="flex flex-wrap gap-2">
                  {['cake decorating', 'wedding cakes', 'birthday ideas', 'baking tips', 'recipes', 'gluten-free', 'celebration'].map((tag) => (
                    <Badge key={tag} variant="outline" className="text-xs cursor-pointer hover:bg-baby-pink hover:text-white hover:border-baby-pink transition-colors">
                      {tag}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold text-gray-900">All Articles</h2>
              <div className="text-gray-600">
                {filteredPosts.length} articles found
              </div>
            </div>

            {filteredPosts.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {filteredPosts.map((post) => (
                  <Card key={post.id} className="overflow-hidden hover:shadow-soft transition-all duration-300 cursor-pointer group">
                    <div className="aspect-video overflow-hidden">
                      <ImageWithFallback
                        src={post.image}
                        alt={post.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                    </div>
                    <CardContent className="p-4">
                      <div className="flex items-center justify-between mb-3">
                        <Badge variant="outline" className="text-xs">
                          {post.category}
                        </Badge>
                        <span className="text-sm text-gray-500">{post.readTime}</span>
                      </div>
                      <h3 className="font-bold text-gray-900 mb-2 group-hover:text-baby-pink transition-colors line-clamp-2">
                        {post.title}
                      </h3>
                      <p className="text-gray-600 text-sm mb-3 line-clamp-3">
                        {post.excerpt}
                      </p>
                      <div className="flex items-center justify-between text-xs text-gray-500">
                        <div className="flex items-center">
                          <User className="w-3 h-3 mr-1" />
                          <span className="mr-3">{post.author}</span>
                          <Calendar className="w-3 h-3 mr-1" />
                          <span>{formatDate(post.date)}</span>
                        </div>
                        <Button variant="link" className="p-0 h-auto text-baby-pink text-xs">
                          Read More
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            ) : (
              <div className="text-center py-12">
                <div className="text-gray-400 mb-4">
                  <Search className="w-12 h-12 mx-auto" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  No articles found
                </h3>
                <p className="text-gray-600 mb-4">
                  Try adjusting your search or filter criteria
                </p>
                <Button
                  variant="outline"
                  onClick={() => {
                    setSearchQuery('');
                    setSelectedCategory('All');
                  }}
                >
                  Clear Filters
                </Button>
              </div>
            )}

            {/* Load More */}
            {filteredPosts.length > 0 && (
              <div className="text-center mt-8">
                <Button variant="outline" className="border-baby-pink text-baby-pink hover:bg-baby-pink hover:text-white">
                  Load More Articles
                </Button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};