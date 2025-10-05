import { Hono } from 'npm:hono';
import { cors } from 'npm:hono/cors';
import { logger } from 'npm:hono/logger';
import { createClient } from 'npm:@supabase/supabase-js@2';
import * as kv from './kv_store.tsx';

const app = new Hono();

// Configure CORS and logging
app.use('*', cors({
  origin: ['*'],
  credentials: true,
}));
app.use('*', logger(console.log));

// Initialize Supabase client
const supabase = createClient(
  Deno.env.get('SUPABASE_URL')!,
  Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!,
);

// Initialize storage buckets
const initializeStorage = async () => {
  try {
    const { data: buckets } = await supabase.storage.listBuckets();
    const bucketName = 'make-2f2b4544-product-images';
    const bucketExists = buckets?.some(bucket => bucket.name === bucketName);
    
    if (!bucketExists) {
      const { error } = await supabase.storage.createBucket(bucketName, {
        public: false,
        allowedMimeTypes: ['image/jpeg', 'image/png', 'image/webp'],
        fileSizeLimit: 5242880 // 5MB
      });
      if (error) {
        console.log('Error creating bucket:', error);
      } else {
        console.log('Product images bucket created successfully');
      }
    }
  } catch (error) {
    console.log('Error initializing storage:', error);
  }
};

// Initialize on startup
initializeStorage();

// Auth Routes
app.post('/make-server-2f2b4544/auth/signup', async (c) => {
  try {
    const { email, password, name } = await c.req.json();
    
    if (!email || !password || !name) {
      return c.json({ error: 'Email, password, and name are required' }, 400);
    }

    const { data, error } = await supabase.auth.admin.createUser({
      email,
      password,
      user_metadata: { name },
      // Automatically confirm the user's email since an email server hasn't been configured.
      email_confirm: true
    });

    if (error) {
      console.log('Signup error:', error);
      return c.json({ error: error.message }, 400);
    }

    // Store user profile in KV store
    await kv.set(`user_profile:${data.user.id}`, {
      id: data.user.id,
      email: data.user.email,
      name,
      created_at: new Date().toISOString(),
      order_count: 0,
      total_spent: 0
    });

    return c.json({ 
      message: 'User created successfully',
      user: data.user 
    });
  } catch (error) {
    console.log('Signup error:', error);
    return c.json({ error: 'Internal server error during signup' }, 500);
  }
});

app.post('/make-server-2f2b4544/auth/profile', async (c) => {
  try {
    const accessToken = c.req.header('Authorization')?.split(' ')[1];
    
    if (!accessToken) {
      return c.json({ error: 'No access token provided' }, 401);
    }

    const { data: { user }, error } = await supabase.auth.getUser(accessToken);
    
    if (error || !user) {
      return c.json({ error: 'Invalid or expired token' }, 401);
    }

    const profile = await kv.get(`user_profile:${user.id}`);
    
    if (!profile) {
      return c.json({ error: 'Profile not found' }, 404);
    }

    return c.json({ profile });
  } catch (error) {
    console.log('Profile fetch error:', error);
    return c.json({ error: 'Internal server error while fetching profile' }, 500);
  }
});

// Inventory Management Routes
app.get('/make-server-2f2b4544/inventory', async (c) => {
  try {
    const products = await kv.getByPrefix('product:');
    return c.json({ products });
  } catch (error) {
    console.log('Inventory fetch error:', error);
    return c.json({ error: 'Failed to fetch inventory' }, 500);
  }
});

app.get('/make-server-2f2b4544/inventory/:productId', async (c) => {
  try {
    const productId = c.req.param('productId');
    const product = await kv.get(`product:${productId}`);
    
    if (!product) {
      return c.json({ error: 'Product not found' }, 404);
    }

    return c.json({ product });
  } catch (error) {
    console.log('Product fetch error:', error);
    return c.json({ error: 'Failed to fetch product' }, 500);
  }
});

app.post('/make-server-2f2b4544/inventory', async (c) => {
  try {
    const accessToken = c.req.header('Authorization')?.split(' ')[1];
    const { data: { user }, error } = await supabase.auth.getUser(accessToken);
    
    if (error || !user) {
      return c.json({ error: 'Unauthorized' }, 401);
    }

    const productData = await c.req.json();
    const productId = `prod_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
    
    const product = {
      id: productId,
      ...productData,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString()
    };

    await kv.set(`product:${productId}`, product);
    
    return c.json({ message: 'Product created successfully', product });
  } catch (error) {
    console.log('Product creation error:', error);
    return c.json({ error: 'Failed to create product' }, 500);
  }
});

app.put('/make-server-2f2b4544/inventory/:productId', async (c) => {
  try {
    const accessToken = c.req.header('Authorization')?.split(' ')[1];
    const { data: { user }, error } = await supabase.auth.getUser(accessToken);
    
    if (error || !user) {
      return c.json({ error: 'Unauthorized' }, 401);
    }

    const productId = c.req.param('productId');
    const updateData = await c.req.json();
    
    const existingProduct = await kv.get(`product:${productId}`);
    if (!existingProduct) {
      return c.json({ error: 'Product not found' }, 404);
    }

    const updatedProduct = {
      ...existingProduct,
      ...updateData,
      updated_at: new Date().toISOString()
    };

    await kv.set(`product:${productId}`, updatedProduct);
    
    return c.json({ message: 'Product updated successfully', product: updatedProduct });
  } catch (error) {
    console.log('Product update error:', error);
    return c.json({ error: 'Failed to update product' }, 500);
  }
});

// Order Management Routes
app.post('/make-server-2f2b4544/orders', async (c) => {
  try {
    const accessToken = c.req.header('Authorization')?.split(' ')[1];
    const { data: { user }, error } = await supabase.auth.getUser(accessToken);
    
    if (error || !user) {
      return c.json({ error: 'Unauthorized - please log in to place an order' }, 401);
    }

    const orderData = await c.req.json();
    const orderId = `order_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
    
    // Validate inventory
    for (const item of orderData.items) {
      const product = await kv.get(`product:${item.productId}`);
      if (!product) {
        return c.json({ error: `Product ${item.productId} not found` }, 400);
      }
      if (product.stock < item.quantity) {
        return c.json({ error: `Insufficient stock for ${product.name}` }, 400);
      }
    }

    const order = {
      id: orderId,
      userId: user.id,
      userEmail: user.email,
      items: orderData.items,
      totalAmount: orderData.totalAmount,
      shippingAddress: orderData.shippingAddress,
      billingAddress: orderData.billingAddress,
      giftOptions: orderData.giftOptions || null,
      specialInstructions: orderData.specialInstructions || '',
      status: 'pending',
      paymentStatus: 'pending',
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString()
    };

    await kv.set(`order:${orderId}`, order);
    
    // Update inventory
    for (const item of orderData.items) {
      const product = await kv.get(`product:${item.productId}`);
      product.stock -= item.quantity;
      product.updated_at = new Date().toISOString();
      await kv.set(`product:${item.productId}`, product);
    }

    // Update user profile
    const userProfile = await kv.get(`user_profile:${user.id}`);
    if (userProfile) {
      userProfile.order_count += 1;
      userProfile.total_spent += orderData.totalAmount;
      await kv.set(`user_profile:${user.id}`, userProfile);
    }

    return c.json({ 
      message: 'Order placed successfully', 
      orderId,
      order 
    });
  } catch (error) {
    console.log('Order creation error:', error);
    return c.json({ error: 'Failed to place order' }, 500);
  }
});

app.get('/make-server-2f2b4544/orders', async (c) => {
  try {
    const accessToken = c.req.header('Authorization')?.split(' ')[1];
    const { data: { user }, error } = await supabase.auth.getUser(accessToken);
    
    if (error || !user) {
      return c.json({ error: 'Unauthorized' }, 401);
    }

    const allOrders = await kv.getByPrefix('order:');
    const userOrders = allOrders.filter(order => order.userId === user.id);
    
    return c.json({ orders: userOrders });
  } catch (error) {
    console.log('Orders fetch error:', error);
    return c.json({ error: 'Failed to fetch orders' }, 500);
  }
});

app.get('/make-server-2f2b4544/orders/:orderId', async (c) => {
  try {
    const accessToken = c.req.header('Authorization')?.split(' ')[1];
    const { data: { user }, error } = await supabase.auth.getUser(accessToken);
    
    if (error || !user) {
      return c.json({ error: 'Unauthorized' }, 401);
    }

    const orderId = c.req.param('orderId');
    const order = await kv.get(`order:${orderId}`);
    
    if (!order) {
      return c.json({ error: 'Order not found' }, 404);
    }

    if (order.userId !== user.id) {
      return c.json({ error: 'Access denied' }, 403);
    }

    return c.json({ order });
  } catch (error) {
    console.log('Order fetch error:', error);
    return c.json({ error: 'Failed to fetch order' }, 500);
  }
});

app.put('/make-server-2f2b4544/orders/:orderId/status', async (c) => {
  try {
    const accessToken = c.req.header('Authorization')?.split(' ')[1];
    const { data: { user }, error } = await supabase.auth.getUser(accessToken);
    
    if (error || !user) {
      return c.json({ error: 'Unauthorized' }, 401);
    }

    const orderId = c.req.param('orderId');
    const { status } = await c.req.json();
    
    const order = await kv.get(`order:${orderId}`);
    if (!order) {
      return c.json({ error: 'Order not found' }, 404);
    }

    order.status = status;
    order.updated_at = new Date().toISOString();
    
    await kv.set(`order:${orderId}`, order);
    
    return c.json({ message: 'Order status updated successfully', order });
  } catch (error) {
    console.log('Order status update error:', error);
    return c.json({ error: 'Failed to update order status' }, 500);
  }
});

// Cart Management Routes
app.post('/make-server-2f2b4544/cart/add', async (c) => {
  try {
    const accessToken = c.req.header('Authorization')?.split(' ')[1];
    const { data: { user }, error } = await supabase.auth.getUser(accessToken);
    
    if (error || !user) {
      return c.json({ error: 'Unauthorized' }, 401);
    }

    const { productId, quantity, giftOptions, additionalServices } = await c.req.json();
    
    // Validate product exists
    const product = await kv.get(`product:${productId}`);
    if (!product) {
      return c.json({ error: 'Product not found' }, 404);
    }

    if (product.stock < quantity) {
      return c.json({ error: 'Insufficient stock' }, 400);
    }

    // Get current cart
    const cartKey = `cart:${user.id}`;
    let cart = await kv.get(cartKey) || { items: [], updated_at: new Date().toISOString() };

    // Check if item already exists in cart
    const existingItemIndex = cart.items.findIndex(item => 
      item.productId === productId && 
      JSON.stringify(item.giftOptions) === JSON.stringify(giftOptions) &&
      JSON.stringify(item.additionalServices) === JSON.stringify(additionalServices)
    );

    if (existingItemIndex > -1) {
      cart.items[existingItemIndex].quantity += quantity;
    } else {
      cart.items.push({
        productId,
        productName: product.name,
        productPrice: product.price,
        productImage: product.image,
        quantity,
        giftOptions: giftOptions || null,
        additionalServices: additionalServices || null,
        added_at: new Date().toISOString()
      });
    }

    cart.updated_at = new Date().toISOString();
    await kv.set(cartKey, cart);

    return c.json({ message: 'Item added to cart successfully', cart });
  } catch (error) {
    console.log('Add to cart error:', error);
    return c.json({ error: 'Failed to add item to cart' }, 500);
  }
});

app.get('/make-server-2f2b4544/cart', async (c) => {
  try {
    const accessToken = c.req.header('Authorization')?.split(' ')[1];
    const { data: { user }, error } = await supabase.auth.getUser(accessToken);
    
    if (error || !user) {
      return c.json({ error: 'Unauthorized' }, 401);
    }

    const cart = await kv.get(`cart:${user.id}`) || { items: [] };
    return c.json({ cart });
  } catch (error) {
    console.log('Cart fetch error:', error);
    return c.json({ error: 'Failed to fetch cart' }, 500);
  }
});

app.put('/make-server-2f2b4544/cart/update', async (c) => {
  try {
    const accessToken = c.req.header('Authorization')?.split(' ')[1];
    const { data: { user }, error } = await supabase.auth.getUser(accessToken);
    
    if (error || !user) {
      return c.json({ error: 'Unauthorized' }, 401);
    }

    const { productId, quantity, giftOptions, additionalServices } = await c.req.json();
    
    const cartKey = `cart:${user.id}`;
    let cart = await kv.get(cartKey);
    
    if (!cart) {
      return c.json({ error: 'Cart not found' }, 404);
    }

    const itemIndex = cart.items.findIndex(item => 
      item.productId === productId && 
      JSON.stringify(item.giftOptions) === JSON.stringify(giftOptions) &&
      JSON.stringify(item.additionalServices) === JSON.stringify(additionalServices)
    );

    if (itemIndex === -1) {
      return c.json({ error: 'Item not found in cart' }, 404);
    }

    if (quantity <= 0) {
      cart.items.splice(itemIndex, 1);
    } else {
      cart.items[itemIndex].quantity = quantity;
    }

    cart.updated_at = new Date().toISOString();
    await kv.set(cartKey, cart);

    return c.json({ message: 'Cart updated successfully', cart });
  } catch (error) {
    console.log('Cart update error:', error);
    return c.json({ error: 'Failed to update cart' }, 500);
  }
});

app.delete('/make-server-2f2b4544/cart/clear', async (c) => {
  try {
    const accessToken = c.req.header('Authorization')?.split(' ')[1];
    const { data: { user }, error } = await supabase.auth.getUser(accessToken);
    
    if (error || !user) {
      return c.json({ error: 'Unauthorized' }, 401);
    }

    await kv.del(`cart:${user.id}`);
    return c.json({ message: 'Cart cleared successfully' });
  } catch (error) {
    console.log('Cart clear error:', error);
    return c.json({ error: 'Failed to clear cart' }, 500);
  }
});

// Health check endpoint
app.get('/make-server-2f2b4544/health', (c) => {
  return c.json({ status: 'healthy', timestamp: new Date().toISOString() });
});

// Initialize sample products
app.post('/make-server-2f2b4544/init-products', async (c) => {
  try {
    const sampleProducts = [
      {
        id: 'prod_chocolate_fudge_cake',
        name: 'Decadent Chocolate Fudge Cake',
        description: 'Rich, moist chocolate cake layered with creamy fudge frosting and topped with chocolate ganache.',
        price: 45.99,
        originalPrice: 52.99,
        category: 'Cakes',
        stock: 15,
        image: 'https://images.unsplash.com/photo-1646082192921-272df4780996?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjaG9jb2xhdGUlMjBmdWRnZSUyMGNha2UlMjBiYWtlcnl8ZW58MXx8fHwxNzU4MTkxMzE1fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
        ingredients: ['Premium Dark Chocolate', 'Fresh Eggs', 'Organic Flour', 'Pure Vanilla Extract', 'Unsalted Butter', 'Heavy Cream'],
        inStock: true,
        rating: 4.8,
        reviews: 124
      },
      {
        id: 'prod_vanilla_cupcakes',
        name: 'Vanilla Bean Cupcakes',
        description: 'Classic vanilla cupcakes made with real vanilla bean and topped with fluffy buttercream.',
        price: 24.99,
        category: 'Cupcakes',
        stock: 24,
        image: 'https://images.unsplash.com/photo-1572978577832-287ca6539e9b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjdXBjYWtlcyUyMGJha2VyeSUyMGRpc3BsYXl8ZW58MXx8fHwxNzU4MTkxMzE3fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
        inStock: true,
        rating: 4.6,
        reviews: 89
      },
      {
        id: 'prod_strawberry_cake',
        name: 'Fresh Strawberry Cake',
        description: 'Light and airy cake layered with fresh strawberries and whipped cream.',
        price: 38.99,
        category: 'Cakes',
        stock: 8,
        image: 'https://images.unsplash.com/photo-1667298216085-b0bf5a2e1944?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdHJhd2JlcnJ5JTIwY2FrZSUyMHNsaWNlfGVufDF8fHx8MTc1ODExMTc3OXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
        inStock: true,
        rating: 4.7,
        reviews: 67
      },
      {
        id: 'prod_blueberry_muffins',
        name: 'Blueberry Muffins',
        description: 'Fluffy muffins bursting with fresh blueberries and a hint of lemon zest.',
        price: 18.99,
        category: 'Muffins',
        stock: 36,
        image: 'https://images.unsplash.com/photo-1612009715317-595f87b5002a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHx2YW5pbGxhJTIwbXVmZmlucyUyMGJha2VyeXxlbnwxfHx8fDE3NTgxOTEzMjR8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
        inStock: true,
        rating: 4.5,
        reviews: 43
      }
    ];

    for (const product of sampleProducts) {
      const productWithTimestamps = {
        ...product,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString()
      };
      await kv.set(`product:${product.id}`, productWithTimestamps);
    }

    return c.json({ message: 'Sample products initialized successfully', count: sampleProducts.length });
  } catch (error) {
    console.log('Product initialization error:', error);
    return c.json({ error: 'Failed to initialize products' }, 500);
  }
});

Deno.serve(app.fetch);