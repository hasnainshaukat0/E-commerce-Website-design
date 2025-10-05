import React, { useState, useEffect } from 'react';
import { Button } from '../ui/button';
import { Card, CardContent } from '../ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs';
import { Badge } from '../ui/badge';
import { Checkbox } from '../ui/checkbox';
import { Separator } from '../ui/separator';
import { GiftOptionsModal } from '../GiftOptionsModal';
import { ImageWithFallback } from '../figma/ImageWithFallback';
import { CartService } from '../../utils/supabase/cart';
import { InventoryService } from '../../utils/supabase/inventory';
import { toast } from 'sonner@2.0.3';
import { Minus, Plus, Star, Heart, Share2, ZoomIn, ShoppingCart, CreditCard, Info } from 'lucide-react';

// Import Figma asset images for better product representation
import weddingCakeImg from "figma:asset/f26a38b9c7c29b69155fafb186f170078c8ae328.png";
import birthdaySetImg from "figma:asset/bb5cb01bd926a43955a9fa1e535ab3b4706b2829.png";
import croissantImg from "figma:asset/7b074d4d1e92b8074373d8d5d7852a5ec3c4cee7.png";
import colorfulDonutsImg from "figma:asset/0567f15a22b129d3996fa96dc4207b2696172071.png";

interface ProductPageProps {
  onNavigate: (page: string) => void;
  currentUser?: any;
  accessToken?: string | null;
  onShowAuth?: (tab: 'signin' | 'signup') => void;
  onCartUpdate?: () => void;
  productId?: string | null;
}

export function ProductPage({ onNavigate, currentUser, accessToken, onShowAuth, onCartUpdate, productId }: ProductPageProps) {
  const [quantity, setQuantity] = useState(1);
  const [selectedImage, setSelectedImage] = useState(0);
  const [isGift, setIsGift] = useState(false);
  const [showGiftModal, setShowGiftModal] = useState(false);
  const [teamSetup, setTeamSetup] = useState(false);
  const [isWishlisted, setIsWishlisted] = useState(false);
  const [product, setProduct] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(true);

  // Load product data when productId changes
  useEffect(() => {
    loadProduct(productId);
  }, [productId]);

  const loadProduct = (id: string | null) => {
    setIsLoading(true);
    
    // Get mock products directly from InventoryService
    const mockProducts = InventoryService.getMockProducts();
    
    let selectedProduct = null;
    
    if (id) {
      // Try to find the product by ID
      selectedProduct = mockProducts.find(p => p.id === id);
    }
    
    if (!selectedProduct) {
      // If no product found or no ID provided, use the first featured product
      selectedProduct = mockProducts.find(p => p.id === 'prod_elegant_wedding_cake') || mockProducts[0];
    }
    
    // Convert the product to the format expected by the component
    const formattedProduct = {
      ...selectedProduct,
      nutritionalInfo: {
        calories: 420,
        fat: "18g",
        carbs: "65g",
        protein: "6g",
        sugar: "55g"
      }
    };
    
    setProduct(formattedProduct);
    setIsLoading(false);
  };

  const relatedProducts = [
    {
      id: 'prod_vanilla_cupcakes',
      name: "Vanilla Bean Cupcakes",
      price: 24.99,
      image: 'https://images.unsplash.com/photo-1572978577832-287ca6539e9b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjdXBjYWtlcyUyMGJha2VyeSUyMGRpc3BsYXl8ZW58MXx8fHwxNzU4MTkxMzE3fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral'
    },
    {
      id: 'prod_strawberry_cake',
      name: "Fresh Strawberry Cake",
      price: 38.99,
      image: 'https://images.unsplash.com/photo-1667298216085-b0bf5a2e1944?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdHJhd2JlcnJ5JTIwY2FrZSUyMHNsaWNlfGVufDF8fHx8MTc1ODExMTc3OXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral'
    },
    {
      id: 'prod_blueberry_muffins',
      name: "Blueberry Muffins",
      price: 18.99,
      image: 'https://images.unsplash.com/photo-1612009715317-595f87b5002a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx2YW5pbGxhJTIwbXVmZmlucyUyMGJha2VyeXxlbnwxfHx8fDE3NTgxOTEzMjR8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral'
    }
  ];

  const handleQuantityChange = (action: 'increase' | 'decrease') => {
    if (action === 'increase') {
      setQuantity(prev => prev + 1);
    } else if (action === 'decrease' && quantity > 1) {
      setQuantity(prev => prev - 1);
    }
  };

  const handleAddToCart = async () => {
    try {
      const giftOptions = isGift ? { isGift: true } : undefined;
      const additionalServices = teamSetup ? { teamSetup: true } : undefined;

      const result = await CartService.addToCart(
        product.id,
        quantity,
        giftOptions,
        additionalServices,
        accessToken || undefined
      );

      if (result.success) {
        toast.success(`${product.name} added to cart!`);
        onCartUpdate?.();
      } else {
        toast.error(result.error || 'Failed to add item to cart');
      }
    } catch (error) {
      console.error('Add to cart error:', error);
      toast.error('An unexpected error occurred');
    }
  };

  const handleBuyNow = async () => {
    try {
      // Add to cart first
      await handleAddToCart();
      // Navigate to cart
      onNavigate('cart');
    } catch (error) {
      console.error('Buy now error:', error);
      toast.error('An unexpected error occurred');
    }
  };

  const handleGiftOptionChange = (checked: boolean) => {
    setIsGift(checked);
    if (checked) {
      setShowGiftModal(true);
    }
  };

  const totalPrice = product ? (product.price * quantity + (teamSetup ? 15 : 0)) : 0;

  // Show loading state
  if (isLoading || !product) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-muted-foreground">Loading product details...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white">
      {/* Breadcrumb */}
      <div className="bg-soft-grey py-4">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav className="flex items-center space-x-2 text-sm text-muted-foreground">
            <button onClick={() => onNavigate('home')} className="hover:text-primary transition-colors">
              Home
            </button>
            <span>/</span>
            <button onClick={() => onNavigate('shop')} className="hover:text-primary transition-colors">
              Shop
            </button>
            <span>/</span>
            <span className="text-foreground">{product.category}</span>
            <span>/</span>
            <span className="text-foreground">{product.name}</span>
          </nav>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Product Images */}
          <div className="space-y-4">
            {/* Main Image */}
            <div className="relative aspect-square bg-soft-grey rounded-soft overflow-hidden group">
              <ImageWithFallback
                src={product.images?.[selectedImage] || product.image}
                alt={product.name}
                className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
              />
              <Button
                variant="secondary"
                size="sm"
                className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity"
              >
                <ZoomIn className="w-4 h-4" />
              </Button>
              {product.originalPrice && product.originalPrice > product.price && (
                <Badge className="absolute top-4 left-4 bg-primary text-primary-foreground">
                  Save Rs.{(product.originalPrice - product.price).toFixed(2)}
                </Badge>
              )}
            </div>

            {/* Thumbnail Images */}
            {product.images && product.images.length > 1 && (
              <div className="flex space-x-2">
                {product.images.map((image: string, index: number) => (
                  <button
                    key={index}
                    onClick={() => setSelectedImage(index)}
                    className={`relative aspect-square w-20 h-20 rounded-soft overflow-hidden transition-all ${
                      selectedImage === index 
                        ? 'ring-2 ring-primary ring-offset-2' 
                        : 'opacity-70 hover:opacity-100'
                    }`}
                  >
                    <ImageWithFallback
                      src={image}
                      alt={`${product.name} view ${index + 1}`}
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Product Info */}
          <div className="space-y-6">
            {/* Header */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <Badge variant="secondary" className="bg-warm-yellow text-secondary-foreground">
                  {product.category}
                </Badge>
                <div className="flex items-center space-x-2">
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => setIsWishlisted(!isWishlisted)}
                    className={isWishlisted ? 'text-primary' : 'text-muted-foreground'}
                  >
                    <Heart className={`w-5 h-5 ${isWishlisted ? 'fill-current' : ''}`} />
                  </Button>
                  <Button variant="ghost" size="sm" className="text-muted-foreground">
                    <Share2 className="w-5 h-5" />
                  </Button>
                </div>
              </div>
              
              <h1 className="text-3xl font-semibold text-foreground mb-2">{product.name}</h1>
              
              <div className="flex items-center space-x-4 mb-4">
                <div className="flex items-center space-x-1">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`w-4 h-4 ${
                        i < Math.floor(product.rating || 4.8) 
                          ? 'text-yellow-400 fill-current' 
                          : 'text-gray-300'
                      }`}
                    />
                  ))}
                  <span className="text-sm text-muted-foreground ml-2">
                    {product.rating || 4.8} ({product.reviews || 124} reviews)
                  </span>
                </div>
              </div>

              <p className="text-muted-foreground leading-relaxed">{product.description}</p>
            </div>

            {/* Pricing */}
            <div className="space-y-2">
              <div className="flex items-center space-x-3">
                <span className="text-3xl font-semibold text-primary">Rs.{product.price}</span>
                {product.originalPrice && product.originalPrice > product.price && (
                  <span className="text-lg text-muted-foreground line-through">
                    Rs.{product.originalPrice}
                  </span>
                )}
              </div>
              {product.inStock ? (
                <span className="text-sm text-green-600 font-medium">✓ In Stock</span>
              ) : (
                <span className="text-sm text-red-600 font-medium">✗ Out of Stock</span>
              )}
            </div>

            {/* Quantity Selector */}
            <div className="space-y-4">
              <div className="flex items-center space-x-4">
                <label className="text-sm font-medium">Quantity:</label>
                <div className="flex items-center border border-border rounded-soft">
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => handleQuantityChange('decrease')}
                    disabled={quantity <= 1}
                    className="h-10 w-10 rounded-none"
                  >
                    <Minus className="w-4 h-4" />
                  </Button>
                  <span className="px-4 py-2 min-w-[3rem] text-center">{quantity}</span>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => handleQuantityChange('increase')}
                    className="h-10 w-10 rounded-none"
                  >
                    <Plus className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            </div>

            {/* Gift Options */}
            <Card className="border border-border">
              <CardContent className="p-4">
                <div className="flex items-center space-x-2 mb-3">
                  <Checkbox
                    id="gift-option"
                    checked={isGift}
                    onCheckedChange={handleGiftOptionChange}
                  />
                  <label htmlFor="gift-option" className="text-sm font-medium cursor-pointer">
                    Is this a gift? 🎁
                  </label>
                </div>
                {isGift && (
                  <p className="text-xs text-muted-foreground">
                    Gift options will be configured in the popup. Additional charges may apply.
                  </p>
                )}
              </CardContent>
            </Card>

            {/* Additional Services (Custom Cakes Only) */}
            {product.category === 'Cakes' && (
              <Card className="border border-border">
                <CardContent className="p-4">
                  <div className="flex items-center space-x-2 mb-2">
                    <Checkbox
                      id="team-setup"
                      checked={teamSetup}
                      onCheckedChange={setTeamSetup}
                    />
                    <label htmlFor="team-setup" className="text-sm font-medium cursor-pointer">
                      Team + Full Cake Setup (+Rs.15.00)
                    </label>
                  </div>
                  <div className="flex items-center space-x-1 text-xs text-muted-foreground">
                    <Info className="w-3 h-3" />
                    <span>Includes stands + table sheets. Price based on requirements.</span>
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Price Summary */}
            <Card className="border border-primary/20 bg-primary/5">
              <CardContent className="p-4">
                <div className="space-y-2">
                  <div className="flex justify-between items-center">
                    <span>Subtotal ({quantity} items):</span>
                    <span>Rs.{(product.price * quantity).toFixed(2)}</span>
                  </div>
                  {teamSetup && (
                    <div className="flex justify-between items-center">
                      <span>Team Setup:</span>
                      <span>Rs.15.00</span>
                    </div>
                  )}
                  <Separator />
                  <div className="flex justify-between items-center font-semibold text-lg">
                    <span>Total:</span>
                    <span className="text-primary">Rs.{totalPrice.toFixed(2)}</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Action Buttons */}
            <div className="space-y-3">
              <Button
                onClick={handleAddToCart}
                disabled={!product.inStock}
                className="w-full h-12 bg-primary hover:bg-primary/90 text-primary-foreground shadow-soft"
              >
                <ShoppingCart className="w-5 h-5 mr-2" />
                Add to Cart
              </Button>
              <Button
                onClick={handleBuyNow}
                disabled={!product.inStock}
                variant="outline"
                className="w-full h-12 border-primary text-primary hover:bg-primary hover:text-primary-foreground"
              >
                <CreditCard className="w-5 h-5 mr-2" />
                Buy Now
              </Button>
            </div>
          </div>
        </div>

        {/* Product Details Tabs */}
        <div className="mt-16">
          <Tabs defaultValue="description" className="w-full">
            <TabsList className="grid w-full grid-cols-4 lg:w-1/2">
              <TabsTrigger value="description">Description</TabsTrigger>
              <TabsTrigger value="ingredients">Ingredients</TabsTrigger>
              <TabsTrigger value="reviews">Reviews</TabsTrigger>
              <TabsTrigger value="delivery">Delivery</TabsTrigger>
            </TabsList>
            
            <TabsContent value="description" className="mt-6">
              <Card>
                <CardContent className="p-6">
                  <h3 className="text-lg font-semibold mb-4">Product Description</h3>
                  <p className="text-muted-foreground leading-relaxed mb-4">
                    {product.description}
                  </p>
                  <p className="text-muted-foreground leading-relaxed">
                    This handcrafted delight is made daily using only the finest ingredients. 
                    Each item is carefully prepared to perfection and assembled with our signature techniques 
                    that create the perfect texture and flavor. Perfect for birthdays, anniversaries, or any special occasion 
                    that calls for something extraordinary.
                  </p>
                  <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mt-6 pt-6 border-t">
                    <div>
                      <h4 className="font-medium mb-1">Serves</h4>
                      <p className="text-sm text-muted-foreground">
                        {product.category === 'Cakes' ? '8-10 people' : '1-2 people'}
                      </p>
                    </div>
                    <div>
                      <h4 className="font-medium mb-1">Size</h4>
                      <p className="text-sm text-muted-foreground">
                        {product.category === 'Cakes' ? '9 inch round' : 'Standard size'}
                      </p>
                    </div>
                    <div>
                      <h4 className="font-medium mb-1">Storage</h4>
                      <p className="text-sm text-muted-foreground">Refrigerate 2-3 days</p>
                    </div>
                    <div>
                      <h4 className="font-medium mb-1">Preparation</h4>
                      <p className="text-sm text-muted-foreground">2-3 hours</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
            
            <TabsContent value="ingredients" className="mt-6">
              <Card>
                <CardContent className="p-6">
                  <h3 className="text-lg font-semibold mb-4">Ingredients</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <h4 className="font-medium mb-3">Main Ingredients</h4>
                      <ul className="space-y-2">
                        {(product.ingredients || ['Premium Quality Flour', 'Fresh Eggs', 'Pure Vanilla Extract', 'Unsalted Butter', 'Heavy Cream', 'Natural Flavoring']).map((ingredient: string, index: number) => (
                          <li key={index} className="text-sm text-muted-foreground flex items-center">
                            <span className="w-2 h-2 bg-primary rounded-full mr-3"></span>
                            {ingredient}
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <h4 className="font-medium mb-3">Nutritional Information (per serving)</h4>
                      <div className="space-y-2">
                        <div className="flex justify-between">
                          <span className="text-sm">Calories:</span>
                          <span className="text-sm font-medium">{product.nutritionalInfo?.calories || 350}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-sm">Total Fat:</span>
                          <span className="text-sm font-medium">{product.nutritionalInfo?.fat || '15g'}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-sm">Carbohydrates:</span>
                          <span className="text-sm font-medium">{product.nutritionalInfo?.carbs || '45g'}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-sm">Protein:</span>
                          <span className="text-sm font-medium">{product.nutritionalInfo?.protein || '5g'}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-sm">Sugar:</span>
                          <span className="text-sm font-medium">{product.nutritionalInfo?.sugar || '35g'}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="mt-6 p-4 bg-warm-yellow/20 rounded-soft">
                    <p className="text-sm text-muted-foreground">
                      <strong>Allergen Information:</strong> Contains wheat, eggs, dairy, and may contain traces of nuts. 
                      Please inform us of any allergies when placing your order.
                    </p>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
            
            <TabsContent value="reviews" className="mt-6">
              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between mb-6">
                    <h3 className="text-lg font-semibold">Customer Reviews</h3>
                    <Button variant="outline" size="sm">Write a Review</Button>
                  </div>
                  
                  <div className="space-y-6">
                    {/* Review Summary */}
                    <div className="flex items-center space-x-6 pb-6 border-b">
                      <div className="text-center">
                        <div className="text-3xl font-semibold text-primary">{product.rating || 4.8}</div>
                        <div className="flex items-center mt-1">
                          {[...Array(5)].map((_, i) => (
                            <Star
                              key={i}
                              className={`w-4 h-4 ${
                                i < Math.floor(product.rating || 4.8) 
                                  ? 'text-yellow-400 fill-current' 
                                  : 'text-gray-300'
                              }`}
                            />
                          ))}
                        </div>
                        <div className="text-sm text-muted-foreground mt-1">
                          {product.reviews || 124} reviews
                        </div>
                      </div>
                      <div className="flex-1 space-y-2">
                        {[5, 4, 3, 2, 1].map((stars) => (
                          <div key={stars} className="flex items-center space-x-2">
                            <span className="text-sm w-8">{stars}★</span>
                            <div className="flex-1 h-2 bg-muted rounded-full">
                              <div 
                                className="h-full bg-yellow-400 rounded-full" 
                                style={{ width: `${stars === 5 ? 70 : stars === 4 ? 20 : 5}%` }}
                              ></div>
                            </div>
                            <span className="text-sm text-muted-foreground w-8">
                              {stars === 5 ? 87 : stars === 4 ? 25 : stars === 3 ? 8 : stars === 2 ? 3 : 1}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Individual Reviews */}
                    <div className="space-y-4">
                      {[
                        {
                          name: "Sarah M.",
                          rating: 5,
                          date: "2 days ago",
                          comment: "Absolutely divine! The flavor is rich and the presentation is to die for. Perfect for my daughter's birthday party."
                        },
                        {
                          name: "Mike R.", 
                          rating: 5,
                          date: "1 week ago",
                          comment: "Best bakery item I've ever had. Moist, flavorful, and the presentation was beautiful. Will definitely order again!"
                        },
                        {
                          name: "Jennifer L.",
                          rating: 4,
                          date: "2 weeks ago", 
                          comment: "Really good product! The only reason I'm not giving 5 stars is that I wish it was a bit larger for the price, but the quality is definitely there."
                        }
                      ].map((review, index) => (
                        <div key={index} className="border-b pb-4 last:border-b-0">
                          <div className="flex items-center justify-between mb-2">
                            <div className="flex items-center space-x-2">
                              <span className="font-medium">{review.name}</span>
                              <div className="flex items-center">
                                {[...Array(5)].map((_, i) => (
                                  <Star
                                    key={i}
                                    className={`w-3 h-3 ${
                                      i < review.rating 
                                        ? 'text-yellow-400 fill-current' 
                                        : 'text-gray-300'
                                    }`}
                                  />
                                ))}
                              </div>
                            </div>
                            <span className="text-sm text-muted-foreground">{review.date}</span>
                          </div>
                          <p className="text-sm text-muted-foreground">{review.comment}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
            
            <TabsContent value="delivery" className="mt-6">
              <Card>
                <CardContent className="p-6">
                  <h3 className="text-lg font-semibold mb-4">Delivery Information</h3>
                  <div className="space-y-6">
                    <div>
                      <h4 className="font-medium mb-2">Delivery Options</h4>
                      <div className="space-y-3">
                        <div className="flex justify-between items-center p-3 border border-border rounded-soft">
                          <div>
                            <span className="font-medium">Standard Delivery</span>
                            <p className="text-sm text-muted-foreground">2-3 business days</p>
                          </div>
                          <span className="text-primary font-medium">Rs.5.99</span>
                        </div>
                        <div className="flex justify-between items-center p-3 border border-border rounded-soft">
                          <div>
                            <span className="font-medium">Store Pickup</span>
                            <p className="text-sm text-muted-foreground">Available tomorrow</p>
                          </div>
                          <span className="text-green-600 font-medium">Free</span>
                        </div>
                      </div>
                    </div>
                    
                    <div>
                      <h4 className="font-medium mb-2">Delivery Areas</h4>
                      <p className="text-sm text-muted-foreground">
                        We deliver to most areas within the city. For custom cakes and large orders, 
                        we recommend scheduling delivery at least 24 hours in advance.
                      </p>
                    </div>
                    
                    <div>
                      <h4 className="font-medium mb-2">Special Instructions</h4>
                      <p className="text-sm text-muted-foreground">
                        All perishable items are delivered in temperature-controlled packaging. 
                        Please ensure someone is available to receive the order at the specified time.
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>

        {/* Related Products */}
        <div className="mt-16">
          <h3 className="text-2xl font-semibold text-foreground mb-8">You Might Also Like</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {relatedProducts.map((relatedProduct) => (
              <Card 
                key={relatedProduct.id} 
                className="group cursor-pointer hover:shadow-soft transition-all duration-300 hover:-translate-y-1"
                onClick={() => onNavigate('product', relatedProduct.id)}
              >
                <div className="aspect-square overflow-hidden rounded-t-soft">
                  <ImageWithFallback
                    src={relatedProduct.image}
                    alt={relatedProduct.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <CardContent className="p-4">
                  <h4 className="font-medium text-foreground mb-2">{relatedProduct.name}</h4>
                  <p className="text-primary font-semibold">Rs.{relatedProduct.price}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>

      {/* Gift Options Modal */}
      <GiftOptionsModal
        isOpen={showGiftModal}
        onClose={() => setShowGiftModal(false)}
        onConfirm={(options) => {
          // Handle gift options
          setShowGiftModal(false);
        }}
      />
    </div>
  );
}