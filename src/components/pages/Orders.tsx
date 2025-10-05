import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { Separator } from '../ui/separator';
import { OrderService, Order } from '../../utils/supabase/orders';
import { ImageWithFallback } from '../figma/ImageWithFallback';
import { toast } from 'sonner@2.0.3';
import { Package, Calendar, MapPin, CreditCard, ShoppingBag, ArrowLeft } from 'lucide-react';

interface OrdersPageProps {
  onNavigate: (page: string) => void;
  currentUser?: any;
  accessToken?: string | null;
  onShowAuth?: (tab: 'signin' | 'signup') => void;
}

export function Orders({ onNavigate, currentUser, accessToken, onShowAuth }: OrdersPageProps) {
  const [orders, setOrders] = useState<Order[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);

  useEffect(() => {
    if (!currentUser || !accessToken) {
      onShowAuth?.('signin');
      return;
    }
    
    fetchOrders();
  }, [currentUser, accessToken]);

  const fetchOrders = async () => {
    if (!accessToken) return;
    
    setIsLoading(true);
    try {
      // Demo mode - return mock orders
      const mockOrders = [
        {
          id: 'order_demo_1',
          userId: currentUser?.id || 'demo_user',
          userEmail: currentUser?.email || 'demo@example.com',
          items: [
            {
              productId: 'prod_chocolate_fudge_cake',
              productName: 'Decadent Chocolate Fudge Cake',
              productPrice: 45.99,
              productImage: 'https://images.unsplash.com/photo-1646082192921-272df4780996?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjaG9jb2xhdGUlMjBmdWRnZSUyMGNha2UlMjBiYWtlcnl8ZW58MXx8fHwxNzU4MTkxMzE1fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
              quantity: 1,
              giftOptions: { isGift: true, giftWrap: true }
            }
          ],
          totalAmount: 48.98,
          shippingAddress: {
            name: 'Demo User',
            street: '123 Demo Street',
            city: 'Demo City',
            state: 'CA',
            zipCode: '90210',
            phone: '(555) 123-4567'
          },
          status: 'delivered' as const,
          paymentStatus: 'paid' as const,
          created_at: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
          updated_at: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString()
        },
        {
          id: 'order_demo_2',
          userId: currentUser?.id || 'demo_user',
          userEmail: currentUser?.email || 'demo@example.com',
          items: [
            {
              productId: 'prod_vanilla_cupcakes',
              productName: 'Vanilla Bean Cupcakes',
              productPrice: 24.99,
              productImage: 'https://images.unsplash.com/photo-1572978577832-287ca6539e9b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjdXBjYWtlcyUyMGJha2VyeSUyMGRpc3BsYXl8ZW58MXx8fHwxNzU4MTkxMzE3fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
              quantity: 2
            }
          ],
          totalAmount: 49.98,
          shippingAddress: {
            name: 'Demo User',
            street: '123 Demo Street',
            city: 'Demo City',
            state: 'CA',
            zipCode: '90210',
            phone: '(555) 123-4567'
          },
          status: 'baking' as const,
          paymentStatus: 'paid' as const,
          created_at: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
          updated_at: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString()
        }
      ];
      
      setOrders(mockOrders);
    } catch (error) {
      console.error('Fetch orders error:', error);
      toast.error('Failed to fetch orders');
    } finally {
      setIsLoading(false);
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD'
    }).format(amount);
  };

  if (!currentUser) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="text-center max-w-md mx-auto px-4">
          <ShoppingBag className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
          <h2 className="text-2xl font-semibold text-foreground mb-2">Sign In Required</h2>
          <p className="text-muted-foreground mb-6">
            Please sign in to view your order history and track your purchases.
          </p>
          <div className="flex space-x-3 justify-center">
            <Button onClick={() => onShowAuth?.('signin')} variant="outline">
              Sign In
            </Button>
            <Button onClick={() => onShowAuth?.('signup')} className="bg-primary hover:bg-primary/90">
              Create Account
            </Button>
          </div>
        </div>
      </div>
    );
  }

  if (selectedOrder) {
    return (
      <div className="min-h-screen bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* Header */}
          <div className="flex items-center space-x-4 mb-8">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setSelectedOrder(null)}
              className="flex items-center space-x-2"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back to Orders</span>
            </Button>
          </div>

          {/* Order Details */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Main Order Info */}
            <div className="lg:col-span-2 space-y-6">
              <Card>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle>Order #{selectedOrder.id}</CardTitle>
                    <Badge className={OrderService.getStatusColor(selectedOrder.status)}>
                      {OrderService.getStatusText(selectedOrder.status)}
                    </Badge>
                  </div>
                  <p className="text-sm text-muted-foreground">
                    Placed on {formatDate(selectedOrder.created_at)}
                  </p>
                </CardHeader>
                <CardContent className="space-y-6">
                  {/* Order Items */}
                  <div>
                    <h3 className="font-medium mb-4">Order Items</h3>
                    <div className="space-y-4">
                      {selectedOrder.items.map((item, index) => (
                        <div key={index} className="flex items-center space-x-4 p-4 border rounded-soft">
                          <div className="w-16 h-16 bg-soft-grey rounded-soft overflow-hidden flex-shrink-0">
                            <ImageWithFallback
                              src={item.productImage || '/api/placeholder/64/64'}
                              alt={item.productName}
                              className="w-full h-full object-cover"
                            />
                          </div>
                          <div className="flex-1 min-w-0">
                            <h4 className="font-medium truncate">{item.productName}</h4>
                            <p className="text-sm text-muted-foreground">
                              Quantity: {item.quantity} × {formatCurrency(item.productPrice)}
                            </p>
                            {item.giftOptions?.isGift && (
                              <Badge variant="secondary" className="mt-1 mr-2">
                                Gift Item
                              </Badge>
                            )}
                            {item.additionalServices?.teamSetup && (
                              <Badge variant="secondary" className="mt-1">
                                Team Setup
                              </Badge>
                            )}
                          </div>
                          <div className="text-right">
                            <p className="font-medium">
                              {formatCurrency(item.productPrice * item.quantity)}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Special Instructions */}
                  {selectedOrder.specialInstructions && (
                    <div>
                      <h3 className="font-medium mb-2">Special Instructions</h3>
                      <p className="text-sm text-muted-foreground bg-soft-grey p-3 rounded-soft">
                        {selectedOrder.specialInstructions}
                      </p>
                    </div>
                  )}
                </CardContent>
              </Card>
            </div>

            {/* Order Summary & Info */}
            <div className="space-y-6">
              {/* Order Summary */}
              <Card>
                <CardHeader>
                  <CardTitle>Order Summary</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex justify-between">
                    <span>Subtotal:</span>
                    <span>{formatCurrency(selectedOrder.totalAmount)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Delivery:</span>
                    <span className="text-green-600">Free</span>
                  </div>
                  <Separator />
                  <div className="flex justify-between font-semibold">
                    <span>Total:</span>
                    <span className="text-primary">{formatCurrency(selectedOrder.totalAmount)}</span>
                  </div>
                </CardContent>
              </Card>

              {/* Delivery Address */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <MapPin className="w-4 h-4" />
                    <span>Delivery Address</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-sm space-y-1">
                    <p className="font-medium">{selectedOrder.shippingAddress.name}</p>
                    <p>{selectedOrder.shippingAddress.street}</p>
                    <p>
                      {selectedOrder.shippingAddress.city}, {selectedOrder.shippingAddress.state} {selectedOrder.shippingAddress.zipCode}
                    </p>
                    <p>{selectedOrder.shippingAddress.phone}</p>
                  </div>
                </CardContent>
              </Card>

              {/* Payment Info */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <CreditCard className="w-4 h-4" />
                    <span>Payment</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <Badge className={
                    selectedOrder.paymentStatus === 'paid' 
                      ? 'bg-green-100 text-green-800'
                      : selectedOrder.paymentStatus === 'pending'
                      ? 'bg-yellow-100 text-yellow-800'
                      : 'bg-red-100 text-red-800'
                  }>
                    {selectedOrder.paymentStatus.charAt(0).toUpperCase() + selectedOrder.paymentStatus.slice(1)}
                  </Badge>
                  <p className="text-sm text-muted-foreground mt-2">
                    Total: {formatCurrency(selectedOrder.totalAmount)}
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-semibold text-foreground mb-2">My Orders</h1>
          <p className="text-muted-foreground">
            Track your orders and view order history
          </p>
        </div>

        {isLoading ? (
          <div className="flex items-center justify-center py-12">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
          </div>
        ) : orders.length === 0 ? (
          <div className="text-center py-12">
            <Package className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
            <h2 className="text-xl font-semibold text-foreground mb-2">No Orders Yet</h2>
            <p className="text-muted-foreground mb-6">
              You haven't placed any orders yet. Start shopping to see your orders here.
            </p>
            <Button onClick={() => onNavigate('shop')} className="bg-primary hover:bg-primary/90">
              Start Shopping
            </Button>
          </div>
        ) : (
          <div className="space-y-6">
            {orders.map((order) => (
              <Card key={order.id} className="hover:shadow-soft transition-shadow">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between mb-4">
                    <div>
                      <h3 className="font-semibold text-lg">Order #{order.id}</h3>
                      <p className="text-sm text-muted-foreground flex items-center space-x-4">
                        <span className="flex items-center space-x-1">
                          <Calendar className="w-4 h-4" />
                          <span>Placed {formatDate(order.created_at)}</span>
                        </span>
                        <span>{formatCurrency(order.totalAmount)}</span>
                      </p>
                    </div>
                    <div className="text-right">
                      <Badge className={OrderService.getStatusColor(order.status)}>
                        {OrderService.getStatusText(order.status)}
                      </Badge>
                    </div>
                  </div>

                  {/* Order Items Preview */}
                  <div className="flex items-center space-x-4 mb-4">
                    <div className="flex -space-x-2">
                      {order.items.slice(0, 3).map((item, index) => (
                        <div
                          key={index}
                          className="w-12 h-12 bg-soft-grey rounded-full border-2 border-white overflow-hidden"
                        >
                          <ImageWithFallback
                            src={item.productImage || '/api/placeholder/48/48'}
                            alt={item.productName}
                            className="w-full h-full object-cover"
                          />
                        </div>
                      ))}
                      {order.items.length > 3 && (
                        <div className="w-12 h-12 bg-muted rounded-full border-2 border-white flex items-center justify-center">
                          <span className="text-xs font-medium">+{order.items.length - 3}</span>
                        </div>
                      )}
                    </div>
                    <div className="flex-1">
                      <p className="text-sm font-medium">
                        {order.items.length} item{order.items.length !== 1 ? 's' : ''}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {order.items.slice(0, 2).map(item => item.productName).join(', ')}
                        {order.items.length > 2 && '...'}
                      </p>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex items-center justify-between pt-4 border-t">
                    <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                      <MapPin className="w-4 h-4" />
                      <span>
                        Deliver to {order.shippingAddress.city}, {order.shippingAddress.state}
                      </span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => setSelectedOrder(order)}
                      >
                        View Details
                      </Button>
                      {order.status === 'delivered' && (
                        <Button size="sm" variant="outline">
                          Reorder
                        </Button>
                      )}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}