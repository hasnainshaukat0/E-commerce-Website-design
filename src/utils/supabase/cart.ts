import { projectId, publicAnonKey } from './info';
import { OrderItem } from './orders';
import { InventoryService } from './inventory';

const API_BASE = `https://${projectId}.supabase.co/functions/v1/make-server-2f2b4544`;

export interface CartItem extends OrderItem {
  added_at: string;
}

export interface Cart {
  items: CartItem[];
  updated_at: string;
}

export class CartService {
  static async addToCart(
    productId: string, 
    quantity: number, 
    giftOptions?: CartItem['giftOptions'],
    additionalServices?: CartItem['additionalServices'],
    accessToken?: string
  ): Promise<{ success: boolean; cart?: Cart; error?: string }> {
    // In demo mode, always use guest cart (localStorage)
    // Backend integration can be enabled by uncommenting the fetch code below
    
    /*
    if (accessToken) {
      try {
        const response = await fetch(`${API_BASE}/cart/add`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${accessToken}`
          },
          body: JSON.stringify({
            productId,
            quantity,
            giftOptions,
            additionalServices
          })
        });

        const data = await response.json();

        if (!response.ok) {
          return { success: false, error: data.error };
        }

        return { success: true, cart: data.cart };
      } catch (error) {
        console.error('Add to cart error (falling back to guest cart):', error);
        // Fallback to guest cart if backend is unavailable
      }
    }
    */
    
    // Use guest cart for demo mode
    return this.addToGuestCart(productId, quantity, giftOptions, additionalServices);
  }

  static async getCart(accessToken?: string): Promise<{ success: boolean; cart?: Cart; error?: string }> {
    // In demo mode, always use guest cart (localStorage)
    // Backend integration can be enabled by uncommenting the fetch code below
    
    /*
    if (accessToken) {
      try {
        const response = await fetch(`${API_BASE}/cart`, {
          headers: {
            'Authorization': `Bearer ${accessToken}`
          }
        });

        const data = await response.json();

        if (!response.ok) {
          return { success: false, error: data.error };
        }

        return { success: true, cart: data.cart };
      } catch (error) {
        console.error('Get cart error (falling back to guest cart):', error);
        // Fallback to guest cart if backend is unavailable
      }
    }
    */
    
    // Use guest cart for demo mode
    return this.getGuestCart();
  }

  static async updateCartItem(
    productId: string,
    quantity: number,
    giftOptions?: CartItem['giftOptions'],
    additionalServices?: CartItem['additionalServices'],
    accessToken?: string
  ): Promise<{ success: boolean; cart?: Cart; error?: string }> {
    if (!accessToken) {
      // Handle guest cart (localStorage)
      return this.updateGuestCartItem(productId, quantity, giftOptions, additionalServices);
    }

    try {
      const response = await fetch(`${API_BASE}/cart/update`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${accessToken}`
        },
        body: JSON.stringify({
          productId,
          quantity,
          giftOptions,
          additionalServices
        })
      });

      const data = await response.json();

      if (!response.ok) {
        return { success: false, error: data.error };
      }

      return { success: true, cart: data.cart };
    } catch (error) {
      console.error('Update cart error:', error);
      return { success: false, error: 'Failed to update cart' };
    }
  }

  static async clearCart(accessToken?: string): Promise<{ success: boolean; error?: string }> {
    if (!accessToken) {
      // Handle guest cart (localStorage)
      return this.clearGuestCart();
    }

    try {
      const response = await fetch(`${API_BASE}/cart/clear`, {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${accessToken}`
        }
      });

      const data = await response.json();

      if (!response.ok) {
        return { success: false, error: data.error };
      }

      return { success: true };
    } catch (error) {
      console.error('Clear cart error:', error);
      return { success: false, error: 'Failed to clear cart' };
    }
  }

  // Guest cart methods (localStorage)
  private static addToGuestCart(
    productId: string,
    quantity: number,
    giftOptions?: CartItem['giftOptions'],
    additionalServices?: CartItem['additionalServices']
  ): { success: boolean; cart?: Cart; error?: string } {
    try {
      const guestCart = this.getGuestCartFromStorage();
      
      const existingItemIndex = guestCart.items.findIndex(item => 
        item.productId === productId && 
        JSON.stringify(item.giftOptions) === JSON.stringify(giftOptions) &&
        JSON.stringify(item.additionalServices) === JSON.stringify(additionalServices)
      );

      if (existingItemIndex > -1) {
        guestCart.items[existingItemIndex].quantity += quantity;
      } else {
        // Get product details from mock data
        const mockProducts = InventoryService.getMockProducts();
        const product = mockProducts.find(p => p.id === productId);
        
        if (!product) {
          return { success: false, error: 'Product not found' };
        }

        guestCart.items.push({
          productId,
          productName: product.name,
          productPrice: product.price,
          productImage: product.image,
          quantity,
          giftOptions,
          additionalServices,
          added_at: new Date().toISOString()
        });
      }

      guestCart.updated_at = new Date().toISOString();
      this.saveGuestCartToStorage(guestCart);

      return { success: true, cart: guestCart };
    } catch (error) {
      console.error('Guest cart add error:', error);
      return { success: false, error: 'Failed to add item to cart' };
    }
  }

  private static getGuestCart(): { success: boolean; cart?: Cart; error?: string } {
    try {
      const cart = this.getGuestCartFromStorage();
      return { success: true, cart };
    } catch (error) {
      console.error('Guest cart get error:', error);
      return { success: false, error: 'Failed to get cart' };
    }
  }

  private static updateGuestCartItem(
    productId: string,
    quantity: number,
    giftOptions?: CartItem['giftOptions'],
    additionalServices?: CartItem['additionalServices']
  ): { success: boolean; cart?: Cart; error?: string } {
    try {
      const guestCart = this.getGuestCartFromStorage();
      
      const itemIndex = guestCart.items.findIndex(item => 
        item.productId === productId && 
        JSON.stringify(item.giftOptions) === JSON.stringify(giftOptions) &&
        JSON.stringify(item.additionalServices) === JSON.stringify(additionalServices)
      );

      if (itemIndex === -1) {
        return { success: false, error: 'Item not found in cart' };
      }

      if (quantity <= 0) {
        guestCart.items.splice(itemIndex, 1);
      } else {
        guestCart.items[itemIndex].quantity = quantity;
      }

      guestCart.updated_at = new Date().toISOString();
      this.saveGuestCartToStorage(guestCart);

      return { success: true, cart: guestCart };
    } catch (error) {
      console.error('Guest cart update error:', error);
      return { success: false, error: 'Failed to update cart' };
    }
  }

  private static clearGuestCart(): { success: boolean; error?: string } {
    try {
      localStorage.removeItem('dough_art_guest_cart');
      return { success: true };
    } catch (error) {
      console.error('Guest cart clear error:', error);
      return { success: false, error: 'Failed to clear cart' };
    }
  }

  private static getGuestCartFromStorage(): Cart {
    try {
      const cartStr = localStorage.getItem('dough_art_guest_cart');
      if (cartStr) {
        return JSON.parse(cartStr);
      }
    } catch (error) {
      console.error('Error parsing guest cart:', error);
    }
    
    return {
      items: [],
      updated_at: new Date().toISOString()
    };
  }

  private static saveGuestCartToStorage(cart: Cart): void {
    try {
      localStorage.setItem('dough_art_guest_cart', JSON.stringify(cart));
    } catch (error) {
      console.error('Error saving guest cart:', error);
    }
  }

  // Utility methods
  static calculateCartTotal(cart: Cart): number {
    return cart.items.reduce((total, item) => {
      let itemTotal = item.productPrice * item.quantity;
      
      // Add additional service costs
      if (item.additionalServices?.teamSetup) {
        itemTotal += 15;
      }
      
      // Gift options might have additional costs in the future
      if (item.giftOptions?.giftWrap) {
        itemTotal += 2.99;
      }
      
      return total + itemTotal;
    }, 0);
  }

  static getCartItemCount(cart: Cart): number {
    return cart.items.reduce((count, item) => count + item.quantity, 0);
  }

  static async mergeGuestCartWithUserCart(accessToken: string): Promise<{ success: boolean; error?: string }> {
    try {
      const guestCart = this.getGuestCartFromStorage();
      
      if (guestCart.items.length === 0) {
        return { success: true };
      }

      // Add each guest cart item to user cart
      for (const item of guestCart.items) {
        await this.addToCart(
          item.productId,
          item.quantity,
          item.giftOptions,
          item.additionalServices,
          accessToken
        );
      }

      // Clear guest cart
      this.clearGuestCart();
      
      return { success: true };
    } catch (error) {
      console.error('Merge cart error:', error);
      return { success: false, error: 'Failed to merge carts' };
    }
  }
}