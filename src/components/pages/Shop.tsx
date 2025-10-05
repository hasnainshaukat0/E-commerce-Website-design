import React, { useState, useEffect } from 'react';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Badge } from '../ui/badge';
import { Card, CardContent } from '../ui/card';
import { ProductCard } from '../ProductCard';
import { GiftOptionsModal } from '../GiftOptionsModal';
import { InventoryService, Product } from '../../utils/supabase/inventory';
import { CartService } from '../../utils/supabase/cart';
import { toast } from 'sonner@2.0.3';
import { Search, Filter, SlidersHorizontal, Gift } from 'lucide-react';

interface ShopProps {
  onNavigate: (page: string, productId?: string) => void;
  currentUser?: any;
  accessToken?: string | null;
  onCartUpdate?: () => void;
}

export const Shop: React.FC<ShopProps> = ({ onNavigate, currentUser, accessToken, onCartUpdate }) => {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('name');
  const [showGiftModal, setShowGiftModal] = useState(false);
  const [currentProduct, setCurrentProduct] = useState<Product | null>(null);
  const [products, setProducts] = useState<Product[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  const categories = ['All', 'Cakes', 'Cupcakes', 'Pastries', 'Breads', 'Cookies', 'Muffins'];

  // Load products on mount
  useEffect(() => {
    loadProducts();
  }, []);

  const loadProducts = async () => {
    setIsLoading(true);
    try {
      const result = await InventoryService.getAllProducts();
      if (result.success && result.products) {
        setProducts(result.products);
      } else {
        toast.error(result.error || 'Failed to load products');
      }
    } catch (error) {
      console.error('Load products error:', error);
      toast.error('Failed to load products');
    } finally {
      setIsLoading(false);
    }
  };

  const getSortType = (sortBy: string): 'name' | 'price' | 'rating' | 'newest' => {
    switch (sortBy) {
      case 'price-low':
      case 'price-high':
        return 'price';
      case 'rating':
        return 'rating';
      case 'newest':
        return 'newest';
      default:
        return 'name';
    }
  };

  let filteredProducts = InventoryService.filterProducts(products, {
    category: selectedCategory === 'All' ? undefined : selectedCategory,
    searchTerm: searchQuery,
    inStock: true
  });

  filteredProducts = InventoryService.sortProducts(filteredProducts, getSortType(sortBy));

  // Handle price-high separately since we need to reverse the order
  if (sortBy === 'price-high') {
    filteredProducts = [...filteredProducts].reverse();
  }

  const handleAddToCart = async (product: Product, giftOptions?: any) => {
    try {
      const result = await CartService.addToCart(
        product.id,
        1,
        giftOptions ? { isGift: true, ...giftOptions } : undefined,
        undefined,
        accessToken || undefined
      );

      if (result.success) {
        toast.success(`${product.name} added to cart!`);
        onCartUpdate?.();
      } else {
        toast.error(result.error || 'Failed to add to cart');
      }
    } catch (error) {
      console.error('Add to cart error:', error);
      toast.error('An unexpected error occurred');
    }
  };

  const handleQuickView = (product: Product) => {
    // Navigate to product page with the selected product ID
    onNavigate('product', product.id);
  };

  const handleGiftModalAddToCart = async (giftOptions: any[]) => {
    if (currentProduct) {
      await handleAddToCart(currentProduct, giftOptions[0]);
      setCurrentProduct(null);
      setShowGiftModal(false);
    }
  };

  const handleSimpleAddToCart = (product: Product) => {
    setCurrentProduct(product);
    setShowGiftModal(true);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-4">Our Bakery</h1>
          <p className="text-gray-600">
            Fresh, artisanal baked goods made with love and the finest ingredients
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Sidebar */}
          <div className="lg:w-64 space-y-6">
            {/* Search */}
            <Card>
              <CardContent className="p-4">
                <div className="relative">
                  <Search className="absolute left-3 top-3 w-4 h-4 text-gray-400" />
                  <Input
                    placeholder="Search products..."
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
                  <Filter className="w-4 h-4 mr-2" />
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

            {/* Gift Options Banner */}
            <Card className="bg-gradient-pastel">
              <CardContent className="p-4 text-center">
                <Gift className="w-8 h-8 text-white mx-auto mb-2" />
                <h3 className="font-semibold text-white mb-2">Make it a Gift!</h3>
                <p className="text-sm text-white/90 mb-3">
                  Add gift wrapping, cards, and bags to any order
                </p>
                <Badge className="bg-white text-gray-800">
                  Available at checkout
                </Badge>
              </CardContent>
            </Card>
          </div>

          {/* Main Content */}
          <div className="flex-1">
            {/* Sort and Filter */}
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 gap-4">
              <div className="flex items-center gap-2">
                <span className="text-gray-700">
                  {filteredProducts.length} products found
                </span>
                {selectedCategory !== 'All' && (
                  <Badge variant="outline">
                    {selectedCategory}
                  </Badge>
                )}
              </div>
              
              <div className="flex items-center gap-2">
                <SlidersHorizontal className="w-4 h-4 text-gray-500" />
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="border border-gray-300 rounded-md px-3 py-1 text-sm"
                >
                  <option value="name">Sort by Name</option>
                  <option value="price-low">Price: Low to High</option>
                  <option value="price-high">Price: High to Low</option>
                  <option value="rating">Highest Rated</option>
                </select>
              </div>
            </div>

            {/* Products Grid */}
            {isLoading ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {[...Array(6)].map((_, index) => (
                  <Card key={index} className="overflow-hidden">
                    <div className="aspect-square bg-gray-200 animate-pulse"></div>
                    <CardContent className="p-4">
                      <div className="h-4 bg-gray-200 rounded animate-pulse mb-2"></div>
                      <div className="h-3 bg-gray-200 rounded animate-pulse w-2/3"></div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            ) : filteredProducts.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredProducts.map((product) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    onAddToCart={handleSimpleAddToCart}
                    onQuickView={handleQuickView}
                  />
                ))}
              </div>
            ) : (
              <div className="text-center py-12">
                <div className="text-gray-400 mb-4">
                  <Search className="w-12 h-12 mx-auto" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  No products found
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
          </div>
        </div>
      </div>

      {/* Gift Options Modal */}
      <GiftOptionsModal
        isOpen={showGiftModal}
        onClose={() => {
          setShowGiftModal(false);
          setCurrentProduct(null);
        }}
        onApply={handleGiftModalAddToCart}
      />
    </div>
  );
};