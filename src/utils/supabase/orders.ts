import { projectId, publicAnonKey } from './info';

const API_BASE = `https://${projectId}.supabase.co/functions/v1/make-server-2f2b4544`;

export interface OrderItem {
  productId: string;
  productName: string;
  productPrice: number;
  productImage: string;
  quantity: number;
  giftOptions?: {
    isGift: boolean;
    giftCard?: string;
    giftWrap?: boolean;
    giftBagSize?: string;
    giftMessage?: string;
  };
  additionalServices?: {
    teamSetup?: boolean;
  };
}

export interface Order {
  id: string;
  userId: string;
  userEmail: string;
  items: OrderItem[];
  totalAmount: number;
  shippingAddress: {
    name: string;
    street: string;
    city: string;
    state: string;
    zipCode: string;
    phone: string;
  };
  billingAddress?: {
    name: string;
    street: string;
    city: string;
    state: string;
    zipCode: string;
  };
  giftOptions?: any;
  specialInstructions?: string;
  status: 'pending' | 'confirmed' | 'preparing' | 'baking' | 'ready' | 'shipped' | 'delivered' | 'cancelled';
  paymentStatus: 'pending' | 'paid' | 'failed' | 'refunded';
  created_at: string;
  updated_at: string;
}

export interface CreateOrderData {
  items: OrderItem[];
  totalAmount: number;
  shippingAddress: Order['shippingAddress'];
  billingAddress?: Order['billingAddress'];
  giftOptions?: any;
  specialInstructions?: string;
}

export class OrderService {
  static async createOrder(orderData: CreateOrderData, accessToken: string): Promise<{ success: boolean; orderId?: string; order?: Order; error?: string }> {
    try {
      const response = await fetch(`${API_BASE}/orders`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${accessToken}`
        },
        body: JSON.stringify(orderData)
      });

      const data = await response.json();

      if (!response.ok) {
        return { success: false, error: data.error };
      }

      return { 
        success: true, 
        orderId: data.orderId,
        order: data.order 
      };
    } catch (error) {
      console.error('Create order error:', error);
      return { success: false, error: 'Failed to create order' };
    }
  }

  static async getUserOrders(accessToken: string): Promise<{ success: boolean; orders?: Order[]; error?: string }> {
    try {
      const response = await fetch(`${API_BASE}/orders`, {
        headers: {
          'Authorization': `Bearer ${accessToken}`
        }
      });

      const data = await response.json();

      if (!response.ok) {
        return { success: false, error: data.error };
      }

      return { success: true, orders: data.orders };
    } catch (error) {
      console.error('Fetch orders error:', error);
      return { success: false, error: 'Failed to fetch orders' };
    }
  }

  static async getOrder(orderId: string, accessToken: string): Promise<{ success: boolean; order?: Order; error?: string }> {
    try {
      const response = await fetch(`${API_BASE}/orders/${orderId}`, {
        headers: {
          'Authorization': `Bearer ${accessToken}`
        }
      });

      const data = await response.json();

      if (!response.ok) {
        return { success: false, error: data.error };
      }

      return { success: true, order: data.order };
    } catch (error) {
      console.error('Fetch order error:', error);
      return { success: false, error: 'Failed to fetch order' };
    }
  }

  static async updateOrderStatus(orderId: string, status: Order['status'], accessToken: string): Promise<{ success: boolean; order?: Order; error?: string }> {
    try {
      const response = await fetch(`${API_BASE}/orders/${orderId}/status`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${accessToken}`
        },
        body: JSON.stringify({ status })
      });

      const data = await response.json();

      if (!response.ok) {
        return { success: false, error: data.error };
      }

      return { success: true, order: data.order };
    } catch (error) {
      console.error('Update order status error:', error);
      return { success: false, error: 'Failed to update order status' };
    }
  }

  static getStatusText(status: Order['status']): string {
    switch (status) {
      case 'pending': return 'Order Pending';
      case 'confirmed': return 'Order Confirmed';
      case 'preparing': return 'Preparing Ingredients';
      case 'baking': return 'Baking in Progress';
      case 'ready': return 'Ready for Pickup/Delivery';
      case 'shipped': return 'Shipped';
      case 'delivered': return 'Delivered';
      case 'cancelled': return 'Cancelled';
      default: return 'Unknown Status';
    }
  }

  static getStatusColor(status: Order['status']): string {
    switch (status) {
      case 'pending': return 'bg-yellow-100 text-yellow-800';
      case 'confirmed': return 'bg-blue-100 text-blue-800';
      case 'preparing': return 'bg-purple-100 text-purple-800';
      case 'baking': return 'bg-orange-100 text-orange-800';
      case 'ready': return 'bg-green-100 text-green-800';
      case 'shipped': return 'bg-indigo-100 text-indigo-800';
      case 'delivered': return 'bg-green-100 text-green-800';
      case 'cancelled': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  }
}