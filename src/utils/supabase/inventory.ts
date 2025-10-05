import { projectId, publicAnonKey } from './info';

// Import Figma asset images
import weddingCakeImg from "figma:asset/f26a38b9c7c29b69155fafb186f170078c8ae328.png";
import birthdaySetImg from "figma:asset/bb5cb01bd926a43955a9fa1e535ab3b4706b2829.png";
import engagementCakeImg from "figma:asset/b49355d3c7c0f9f22ec8c7d15a906143ec058089.png";
import rainbowKidsCakeImg from "figma:asset/afc3c13d595ba1ce13483536f01b38ac09e32352.png";
import celebrationThemeImg from "figma:asset/0c536a4ff837b487d7334b36f1372bb44d4e5699.png";
import croissantImg from "figma:asset/7b074d4d1e92b8074373d8d5d7852a5ec3c4cee7.png";
import colorfulDonutsImg from "figma:asset/0567f15a22b129d3996fa96dc4207b2696172071.png";
import chocolateDonutsImg from "figma:asset/078d8b59f8821eebc3707255233bb3f464b180c1.png";

const API_BASE = `https://${projectId}.supabase.co/functions/v1/make-server-2f2b4544`;

export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  originalPrice?: number;
  category: string;
  stock: number;
  image: string;
  images?: string[];
  ingredients?: string[];
  inStock: boolean;
  rating?: number;
  reviews?: number;
  created_at: string;
  updated_at: string;
}

export class InventoryService {
  static async getAllProducts(): Promise<{ success: boolean; products?: Product[]; error?: string }> {
    // For demo mode, always return mock products
    // Backend integration can be enabled by uncommenting the fetch code below
    
    /*
    try {
      const response = await fetch(`${API_BASE}/inventory`, {
        headers: {
          'Authorization': `Bearer ${publicAnonKey}`
        }
      });

      const data = await response.json();

      if (!response.ok) {
        return { success: false, error: data.error };
      }

      return { success: true, products: data.products };
    } catch (error) {
      console.error('Fetch products error:', error);
      // Fallback to mock products if backend is unavailable
    }
    */
    
    // Return mock products for demo mode
    return { 
      success: true, 
      products: this.getMockProducts()
    };
  }

  static async getProductById(id: string): Promise<{ success: boolean; product?: Product; error?: string }> {
    // For demo mode, get product from mock data
    // Backend integration can be enabled by uncommenting the fetch code below
    
    /*
    try {
      const response = await fetch(`${API_BASE}/inventory/${id}`, {
        headers: {
          'Authorization': `Bearer ${publicAnonKey}`
        }
      });

      const data = await response.json();

      if (!response.ok) {
        return { success: false, error: data.error };
      }

      return { success: true, product: data.product };
    } catch (error) {
      console.error('Fetch product by ID error:', error);
      // Fallback to mock products if backend is unavailable
    }
    */
    
    try {
      // Get product from mock data
      const mockProducts = this.getMockProducts();
      const product = mockProducts.find(p => p.id === id);
      
      if (product) {
        return { success: true, product };
      } else {
        return { success: false, error: 'Product not found' };
      }
    } catch (error) {
      console.error('Get product by ID error:', error);
      return { success: false, error: 'Failed to fetch product' };
    }
  }

  static async initializeSampleProducts(): Promise<{ success: boolean; error?: string }> {
    // In demo mode, products are already available as mock data
    // No need to initialize anything
    return { success: true };
  }

  // Mock products for offline/demo mode
  static getMockProducts(): Product[] {
    return [
      {
        id: 'prod_elegant_wedding_cake',
        name: 'Elegant Wedding Cake',
        description: 'A stunning four-tier wedding cake with delicate sugar roses and pearl details. Perfect for your special day.',
        price: 299.99,
        originalPrice: 349.99,
        category: 'Cakes',
        stock: 5,
        image: weddingCakeImg,
        images: [
          weddingCakeImg,
          'https://images.unsplash.com/photo-1571115764595-644a1f56a55c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdHJhd2JlcnJ5JTIwY2FrZXxlbnwxfHx8fDE3NTgyMzAwOTh8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
          'https://images.unsplash.com/photo-1578985545062-69928b1d9587?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjaG9jb2xhdGUlMjBjYWtlJTIwc2xpY2V8ZW58MXx8fHwxNzU4MjMwMDkzfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral'
        ],
        ingredients: ['Premium Vanilla Cake', 'Swiss Buttercream', 'Sugar Roses', 'Edible Pearls', 'Fresh Cream', 'Organic Flour'],
        inStock: true,
        rating: 4.9,
        reviews: 87,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString()
      },
      {
        id: 'prod_birthday_celebration_set',
        name: 'Birthday Celebration Set',
        description: 'Complete birthday package with custom cake, decorated cupcakes, and cake pops in beautiful pastel colors.',
        price: 89.99,
        originalPrice: 109.99,
        category: 'Cakes',
        stock: 12,
        image: birthdaySetImg,
        images: [
          birthdaySetImg,
          'https://images.unsplash.com/photo-1572978577832-287ca6539e9b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjdXBjYWtlcyUyMGJha2VyeSUyMGRpc3BsYXl8ZW58MXx8fHwxNzU4MTkxMzE3fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
          'https://images.unsplash.com/photo-1623428454614-abaf00244e52?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjdXBjYWtlJTIwZnJvc3Rpbmd8ZW58MXx8fHwxNzU4MjMwMDk2fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral'
        ],
        ingredients: ['Vanilla Bean Cake', 'Buttercream Frosting', 'Sugar Roses', 'Natural Food Coloring', 'Premium Chocolate', 'Fresh Cream'],
        inStock: true,
        rating: 4.8,
        reviews: 156,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString()
      },
      {
        id: 'prod_rainbow_kids_cake',
        name: 'Rainbow Fantasy Kids Cake',
        description: 'Custom children\'s birthday cake with rainbow design, butterflies, daisies, and personalized name. Perfect for little ones\' special day.',
        price: 75.99,
        originalPrice: 89.99,
        category: 'Cakes',
        stock: 10,
        image: rainbowKidsCakeImg,
        images: [
          rainbowKidsCakeImg,
          'https://images.unsplash.com/photo-1578985545062-69928b1d9587?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjaG9jb2xhdGUlMjBjYWtlJTIwc2xpY2V8ZW58MXx8fHwxNzU4MjMwMDkzfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
          'https://images.unsplash.com/photo-1426869170651-7d7fdc27e551?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx2YW5pbGxhJTIwY3VwY2FrZXN8ZW58MXx8fHwxNzU4MjMwMDk1fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral'
        ],
        ingredients: ['Vanilla Sponge Cake', 'Rainbow Buttercream', 'Edible Butterflies', 'Sugar Flowers', 'Natural Food Coloring', 'Fondant'],
        inStock: true,
        rating: 4.9,
        reviews: 92,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString()
      },
      {
        id: 'prod_celebration_theme_cake',
        name: 'Festive Celebration Cake',
        description: 'Vibrant themed celebration cake with custom decorations, perfect for cultural celebrations and special occasions.',
        price: 95.99,
        category: 'Cakes',
        stock: 6,
        image: celebrationThemeImg,
        images: [
          celebrationThemeImg,
          'https://images.unsplash.com/photo-1568701148740-37455d9f68b9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjaG9jb2xhdGUlMjBjYWtlfGVufDF8fHx8MTc1ODIzMDA5Mnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
          'https://images.unsplash.com/photo-1646082192921-272df4780996?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjaG9jb2xhdGUlMjBmdWRnZSUyMGNha2UlMjBiYWtlcnl8ZW58MXx8fHwxNzU4MTkxMzE1fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral'
        ],
        ingredients: ['Rich Chocolate Cake', 'Colored Fondant', 'Gold Decorative Elements', 'Custom Figurines', 'Swiss Buttercream', 'Edible Glitter'],
        inStock: true,
        rating: 4.8,
        reviews: 67,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString()
      },
      {
        id: 'prod_engagement_celebration_cake',
        name: 'Engagement Celebration Cake',
        description: 'Custom engagement cake with edible ring box design. Personalized with names and special message.',
        price: 125.99,
        category: 'Cakes',
        stock: 8,
        image: engagementCakeImg,
        images: [
          engagementCakeImg,
          'https://images.unsplash.com/photo-1568701148740-37455d9f68b9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjaG9jb2xhdGUlMjBjYWtlfGVufDF8fHx8MTc1ODIzMDA5Mnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
          'https://images.unsplash.com/photo-1646082192921-272df4780996?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjaG9jb2xhdGUlMjBmdWRnZSUyMGNha2UlMjBiYWtlcnl8ZW58MXx8fHwxNzU4MTkxMzE1fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral'
        ],
        ingredients: ['Rich Chocolate Cake', 'Vanilla Fondant', 'Edible Gold Details', 'Modeling Chocolate', 'Swiss Buttercream', 'Premium Cocoa'],
        inStock: true,
        rating: 4.9,
        reviews: 73,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString()
      },
      {
        id: 'prod_vanilla_cupcakes',
        name: 'Vanilla Bean Cupcakes',
        description: 'Classic vanilla cupcakes made with real vanilla bean and topped with fluffy buttercream.',
        price: 24.99,
        category: 'Cupcakes',
        stock: 24,
        image: 'https://images.unsplash.com/photo-1572978577832-287ca6539e9b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjdXBjYWtlcyUyMGJha2VyeSUyMGRpc3BsYXl8ZW58MXx8fHwxNzU4MTkxMzE3fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
        images: [
          'https://images.unsplash.com/photo-1572978577832-287ca6539e9b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjdXBjYWtlcyUyMGJha2VyeSUyMGRpc3BsYXl8ZW58MXx8fHwxNzU4MTkxMzE3fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
          'https://images.unsplash.com/photo-1426869170651-7d7fdc27e551?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx2YW5pbGxhJTIwY3VwY2FrZXN8ZW58MXx8fHwxNzU4MjMwMDk1fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
          'https://images.unsplash.com/photo-1623428454614-abaf00244e52?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjdXBjYWtlJTIwZnJvc3Rpbmd8ZW58MXx8fHwxNzU4MjMwMDk2fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral'
        ],
        ingredients: ['Vanilla Bean', 'Fresh Eggs', 'Organic Flour', 'Pure Vanilla Extract', 'Unsalted Butter', 'Heavy Cream'],
        inStock: true,
        rating: 4.6,
        reviews: 89,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString()
      },
      {
        id: 'prod_strawberry_cake',
        name: 'Fresh Strawberry Cake',
        description: 'Light and airy cake layered with fresh strawberries and whipped cream.',
        price: 38.99,
        category: 'Cakes',
        stock: 8,
        image: 'https://images.unsplash.com/photo-1667298216085-b0bf5a2e1944?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdHJhd2JlcnJ5JTIwY2FrZSUyMHNsaWNlfGVufDF8fHx8MTc1ODExMTc3OXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
        images: [
          'https://images.unsplash.com/photo-1667298216085-b0bf5a2e1944?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdHJhd2JlcnJ5JTIwY2FrZSUyMHNsaWNlfGVufDF8fHx8MTc1ODExMTc3OXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
          'https://images.unsplash.com/photo-1571115764595-644a1f56a55c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdHJhd2JlcnJ5JTIwY2FrZXxlbnwxfHx8fDE3NTgyMzAwOTh8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
          'https://images.unsplash.com/photo-1464349095431-e9a21285b5f3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdHJhd2JlcnJpZXMlMjBjYWtlfGVufDF8fHx8MTc1ODIzMDA5OXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral'
        ],
        ingredients: ['Fresh Strawberries', 'Whipped Cream', 'Organic Flour', 'Pure Vanilla Extract', 'Unsalted Butter', 'Sugar'],
        inStock: true,
        rating: 4.7,
        reviews: 67,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString()
      },
      {
        id: 'prod_blueberry_muffins',
        name: 'Blueberry Muffins',
        description: 'Fluffy muffins bursting with fresh blueberries and a hint of lemon zest.',
        price: 18.99,
        category: 'Muffins',
        stock: 36,
        image: 'https://images.unsplash.com/photo-1612009715317-595f87b5002a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHx2YW5pbGxhJTIwbXVmZmlucyUyMGJha2VyeXxlbnwxfHx8fDE3NTgxOTEzMjR8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
        images: [
          'https://images.unsplash.com/photo-1612009715317-595f87b5002a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHx2YW5pbGxhJTIwbXVmZmlucyUyMGJha2VyeXxlbnwxfHx8fDE3NTgxOTEzMjR8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
          'https://images.unsplash.com/photo-1587668842270-a4b6f8653dec?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxibHVlYmVycnklMjBtdWZmaW5zfGVufDF8fHx8MTc1ODIzMDEwMXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
          'https://images.unsplash.com/photo-1609501676725-7186f08e1e97?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtdWZmaW5zJTIwYmx1ZWJlcnJ5fGVufDF8fHx8MTc1ODIzMDEwMnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral'
        ],
        ingredients: ['Fresh Blueberries', 'Lemon Zest', 'Organic Flour', 'Sugar', 'Unsalted Butter', 'Milk'],
        inStock: true,
        rating: 4.5,
        reviews: 43,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString()
      },
      {
        id: 'prod_butter_croissants',
        name: 'Fresh Butter Croissants',
        description: 'Flaky, buttery croissants made with premium French butter. Light, airy and perfectly golden.',
        price: 15.99,
        category: 'Pastries',
        stock: 48,
        image: croissantImg,
        images: [
          croissantImg,
          'https://images.unsplash.com/photo-1550864297-f7e5e7c0a4b6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjcm9pc3NhbnR8ZW58MXx8fHwxNzU4MjMwMTA0fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
          'https://images.unsplash.com/photo-1605354307532-a3c90a9df2ba?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmcmVuY2glMjBjcm9pc3NhbnR8ZW58MXx8fHwxNzU4MjMwMTA1fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral'
        ],
        ingredients: ['French Butter', 'All-Purpose Flour', 'Fresh Yeast', 'Milk', 'Eggs', 'Sea Salt'],
        inStock: true,
        rating: 4.7,
        reviews: 134,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString()
      },
      {
        id: 'prod_colorful_donuts',
        name: 'Rainbow Glazed Donuts',
        description: 'Vibrant and fun glazed donuts in bright colors. Perfect for parties and celebrations.',
        price: 21.99,
        category: 'Donuts',
        stock: 30,
        image: colorfulDonutsImg,
        images: [
          colorfulDonutsImg,
          'https://images.unsplash.com/photo-1551024709-8f23befc6f87?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb2xvcmZ1bCUyMGRvbnV0c3xlbnwxfHx8fDE3NTgyMzAxMDZ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
          'https://images.unsplash.com/photo-1593560708920-61dd98c46a4e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkb251dHMlMjBnbGF6ZWR8ZW58MXx8fHwxNzU4MjMwMTA3fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral'
        ],
        ingredients: ['Enriched Flour', 'Sugar Glaze', 'Natural Food Coloring', 'Sprinkles', 'Yeast', 'Milk'],
        inStock: true,
        rating: 4.6,
        reviews: 98,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString()
      },
      {
        id: 'prod_chocolate_donuts',
        name: 'Chocolate Sprinkle Donuts',
        description: 'Rich chocolate glazed donuts topped with colorful sprinkles. A classic favorite for all ages.',
        price: 19.99,
        category: 'Donuts',
        stock: 36,
        image: chocolateDonutsImg,
        images: [
          chocolateDonutsImg,
          'https://images.unsplash.com/photo-1551024506-0bccd828d307?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjaG9jb2xhdGUlMjBkb251dHN8ZW58MXx8fHwxNzU4MjMwMTA4fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
          'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkb251dCUyMGNob2NvbGF0ZXxlbnwxfHx8fDE3NTgyMzAxMDl8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral'
        ],
        ingredients: ['Premium Cocoa', 'Chocolate Glaze', 'Rainbow Sprinkles', 'Enriched Flour', 'Sugar', 'Eggs'],
        inStock: true,
        rating: 4.8,
        reviews: 156,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString()
      }
    ];
  }

  static async getProduct(productId: string): Promise<{ success: boolean; product?: Product; error?: string }> {
    try {
      const response = await fetch(`${API_BASE}/inventory/${productId}`, {
        headers: {
          'Authorization': `Bearer ${publicAnonKey}`
        }
      });

      const data = await response.json();

      if (!response.ok) {
        return { success: false, error: data.error };
      }

      return { success: true, product: data.product };
    } catch (error) {
      console.error('Fetch product error:', error);
      return { success: false, error: 'Failed to fetch product' };
    }
  }

  static async createProduct(productData: Omit<Product, 'id' | 'created_at' | 'updated_at'>, accessToken: string): Promise<{ success: boolean; product?: Product; error?: string }> {
    try {
      const response = await fetch(`${API_BASE}/inventory`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${accessToken}`
        },
        body: JSON.stringify(productData)
      });

      const data = await response.json();

      if (!response.ok) {
        return { success: false, error: data.error };
      }

      return { success: true, product: data.product };
    } catch (error) {
      console.error('Create product error:', error);
      return { success: false, error: 'Failed to create product' };
    }
  }

  static async updateProduct(productId: string, updateData: Partial<Product>, accessToken: string): Promise<{ success: boolean; product?: Product; error?: string }> {
    try {
      const response = await fetch(`${API_BASE}/inventory/${productId}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${accessToken}`
        },
        body: JSON.stringify(updateData)
      });

      const data = await response.json();

      if (!response.ok) {
        return { success: false, error: data.error };
      }

      return { success: true, product: data.product };
    } catch (error) {
      console.error('Update product error:', error);
      return { success: false, error: 'Failed to update product' };
    }
  }



  static filterProducts(products: Product[], filters: {
    category?: string;
    minPrice?: number;
    maxPrice?: number;
    inStock?: boolean;
    searchTerm?: string;
  }): Product[] {
    return products.filter(product => {
      if (filters.category && product.category !== filters.category) return false;
      if (filters.minPrice && product.price < filters.minPrice) return false;
      if (filters.maxPrice && product.price > filters.maxPrice) return false;
      if (filters.inStock !== undefined && product.inStock !== filters.inStock) return false;
      if (filters.searchTerm) {
        const searchLower = filters.searchTerm.toLowerCase();
        const nameMatch = product.name.toLowerCase().includes(searchLower);
        const descMatch = product.description.toLowerCase().includes(searchLower);
        const categoryMatch = product.category.toLowerCase().includes(searchLower);
        if (!nameMatch && !descMatch && !categoryMatch) return false;
      }
      return true;
    });
  }

  static sortProducts(products: Product[], sortBy: 'name' | 'price' | 'rating' | 'newest'): Product[] {
    return [...products].sort((a, b) => {
      switch (sortBy) {
        case 'name':
          return a.name.localeCompare(b.name);
        case 'price':
          return a.price - b.price;
        case 'rating':
          return (b.rating || 0) - (a.rating || 0);
        case 'newest':
          return new Date(b.created_at).getTime() - new Date(a.created_at).getTime();
        default:
          return 0;
      }
    });
  }
}