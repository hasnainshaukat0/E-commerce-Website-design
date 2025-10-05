import React, { useState, useEffect } from 'react';
import { Navigation } from './components/Navigation';
import { Footer } from './components/Footer';
import { Homepage } from './components/pages/Homepage';
import { Shop } from './components/pages/Shop';
import { CustomOrders } from './components/pages/CustomOrders';
import { About } from './components/pages/About';
import { Contact } from './components/pages/Contact';
import { Blog } from './components/pages/Blog';
import { Cart } from './components/pages/Cart';
import { ProductPage } from './components/pages/ProductPage';
import { Orders } from './components/pages/Orders';
import { AuthModal } from './components/auth/AuthModal';
import { AuthService, AuthUser } from './utils/supabase/auth';
import { InventoryService } from './utils/supabase/inventory';
import { CartService } from './utils/supabase/cart';
import { Toaster } from './components/ui/sonner';
import { toast } from 'sonner@2.0.3';

export default function App() {
  const [currentPage, setCurrentPage] = useState('home');
  const [selectedProductId, setSelectedProductId] = useState<string | null>(null);
  const [cartItemCount, setCartItemCount] = useState(0);
  const [currentUser, setCurrentUser] = useState<AuthUser | null>(null);
  const [accessToken, setAccessToken] = useState<string | null>(null);
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [authModalTab, setAuthModalTab] = useState<'signin' | 'signup'>('signin');
  const [isInitialized, setIsInitialized] = useState(false);

  // Initialize app on mount
  useEffect(() => {
    initializeApp();
  }, []);

  // Update cart count when user changes
  useEffect(() => {
    if (currentUser && accessToken) {
      updateCartCount();
    }
  }, [currentUser, accessToken]);

  const initializeApp = async () => {
    try {
      // Check localStorage for saved session first (offline-friendly)
      const savedSession = AuthService.getUserSession();
      if (savedSession) {
        setCurrentUser(savedSession.user);
        setAccessToken(savedSession.accessToken);
      }

      // For now, run in demo mode with mock data
      // Backend integration can be enabled later when needed
      console.log('Running in demo mode with mock data');
      toast.info('Welcome to Dough.Art! Running in demo mode.', {
        duration: 3000,
      });

      setIsInitialized(true);
    } catch (error) {
      console.error('App initialization error:', error);
      // Even if initialization fails, we should still show the app
      setIsInitialized(true);
    }
  };

  const updateCartCount = async () => {
    try {
      const cartResult = await CartService.getCart(accessToken || undefined);
      if (cartResult.success && cartResult.cart) {
        const itemCount = CartService.getCartItemCount(cartResult.cart);
        setCartItemCount(itemCount);
      }
    } catch (error) {
      console.error('Cart count update error:', error);
    }
  };

  const handleNavigate = (page: string, productId?: string) => {
    setCurrentPage(page);
    if (productId) {
      setSelectedProductId(productId);
    } else if (page !== 'product') {
      setSelectedProductId(null);
    }
    // Scroll to top when navigating
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleAuthSuccess = async (user: AuthUser, token: string) => {
    setCurrentUser(user);
    setAccessToken(token);
    
    // Merge guest cart with user cart
    await CartService.mergeGuestCartWithUserCart(token);
    
    // Update cart count
    await updateCartCount();
  };

  const handleSignOut = async () => {
    await AuthService.signOut();
    setCurrentUser(null);
    setAccessToken(null);
    setCartItemCount(0);
    toast.success('Signed out successfully');
  };

  const handleShowAuth = (tab: 'signin' | 'signup' = 'signin') => {
    setAuthModalTab(tab);
    setShowAuthModal(true);
  };

  const renderCurrentPage = () => {
    const pageProps = {
      onNavigate: handleNavigate,
      currentUser,
      accessToken,
      onShowAuth: handleShowAuth,
      onCartUpdate: updateCartCount
    };

    switch (currentPage) {
      case 'home':
        return <Homepage {...pageProps} />;
      case 'shop':
        return <Shop {...pageProps} />;
      case 'custom-orders':
        return <CustomOrders {...pageProps} />;
      case 'about':
        return <About {...pageProps} />;
      case 'contact':
        return <Contact {...pageProps} />;
      case 'blog':
        return <Blog {...pageProps} />;
      case 'cart':
        return <Cart {...pageProps} />;
      case 'product':
        return <ProductPage {...pageProps} productId={selectedProductId} />;
      case 'orders':
        return <Orders {...pageProps} />;
      default:
        return <Homepage {...pageProps} />;
    }
  };

  if (!isInitialized) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-white">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-muted-foreground">Loading Dough.Art bakery...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Navigation 
        currentPage={currentPage} 
        onNavigate={handleNavigate}
        cartItemCount={cartItemCount}
        currentUser={currentUser}
        onSignOut={handleSignOut}
        onShowAuth={handleShowAuth}
      />
      
      <main className="flex-1">
        {renderCurrentPage()}
      </main>
      
      <Footer />

      {/* Auth Modal */}
      <AuthModal
        isOpen={showAuthModal}
        onClose={() => setShowAuthModal(false)}
        onAuthSuccess={handleAuthSuccess}
        defaultTab={authModalTab}
      />

      {/* Toast Notifications */}
      <Toaster position="top-right" />
    </div>
  );
}