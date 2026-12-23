import React, { useState } from 'react';
import { ProductCategory, Product, ColorSwatch, CartItem, MotiveUser } from './types';
import { Navbar } from './components/Navbar';
import Motive from './Motive';
import { MotivePassModal } from './components/MotivePassModal';
import { AccountDrawer } from './components/AccountDrawer';
import { CartDrawer } from './components/CartDrawer';
import { CartPage } from './components/CartPage';
import { AboutModal } from './components/AboutModal';

export default function App() {
  // Navigation & Category State
  const [activeCategory, setActiveCategory] = useState<ProductCategory | 'About' | 'Sale' | 'Kids'>('Shop the Season');
  const [quickFilter, setQuickFilter] = useState<'Top Jackets' | 'Go-to Fleece' | 'Winter Boots' | null>(null);
  const [searchQuery, setSearchQuery] = useState('');

  // Modals & Drawers State
  const [isPassModalOpen, setIsPassModalOpen] = useState(false);
  const [isAccountDrawerOpen, setIsAccountDrawerOpen] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isAboutOpen, setIsAboutOpen] = useState(false);

  // Saved / Wishlist items State
  const [savedProductIds, setSavedProductIds] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem('motive_saved');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  // User State (Zero pre-filled owner email)
  const [user, setUser] = useState<MotiveUser | null>(() => {
    try {
      const saved = localStorage.getItem('motive_user');
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });

  // Shopping Bag State
  const [cart, setCart] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem('motive_cart');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  // Toast feedback
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 2800);
  };

  const handleToggleSave = (productId: string) => {
    let updated: string[];
    if (savedProductIds.includes(productId)) {
      updated = savedProductIds.filter((id) => id !== productId);
      showToast('Removed from Saved Products');
    } else {
      updated = [...savedProductIds, productId];
      showToast('Saved to your Wishlist');
    }
    setSavedProductIds(updated);
    try {
      localStorage.setItem('motive_saved', JSON.stringify(updated));
    } catch (e) {
      console.error(e);
    }
  };

  const saveCart = (newCart: CartItem[]) => {
    setCart(newCart);
    try {
      localStorage.setItem('motive_cart', JSON.stringify(newCart));
    } catch (e) {
      console.error(e);
    }
  };

  const handleSignIn = (newUser: MotiveUser) => {
    setUser(newUser);
    try {
      localStorage.setItem('motive_user', JSON.stringify(newUser));
    } catch (e) {
      console.error(e);
    }
    showToast(`MOTIVE PASS ACTIVATED · 15% Member Discount Applied`);
  };

  const handleSignOut = () => {
    setUser(null);
    try {
      localStorage.removeItem('motive_user');
    } catch (e) {
      console.error(e);
    }
    showToast('Signed out of Motive Pass');
  };

  const handleAddToCart = (product: Product, color: ColorSwatch, size: string) => {
    const existingIndex = cart.findIndex(
      (item) =>
        item.productId === product.id &&
        item.selectedColor.name === color.name &&
        item.selectedSize === size
    );

    let updatedCart: CartItem[];
    if (existingIndex > -1) {
      updatedCart = [...cart];
      updatedCart[existingIndex].quantity += 1;
    } else {
      const newItem: CartItem = {
        id: `${product.id}-${color.name}-${size}-${Date.now()}`,
        productId: product.id,
        name: product.name,
        brand: product.brand,
        price: product.price,
        silhouette: product.silhouette,
        selectedColor: color,
        selectedSize: size,
        quantity: 1,
      };
      updatedCart = [...cart, newItem];
    }

    saveCart(updatedCart);
    showToast(`Added ${product.name} to Bag`);
  };

  const handleUpdateQuantity = (id: string, delta: number) => {
    const updated = cart
      .map((item) => {
        if (item.id === id) {
          const newQty = item.quantity + delta;
          return newQty > 0 ? { ...item, quantity: newQty } : null;
        }
        return item;
      })
      .filter(Boolean) as CartItem[];
    saveCart(updated);
  };

  const handleRemoveCartItem = (id: string) => {
    const updated = cart.filter((item) => item.id !== id);
    saveCart(updated);
  };

  const handleClearCart = () => {
    saveCart([]);
  };

  const scrollToCatalog = () => {
    setTimeout(() => {
      const el = document.getElementById('catalog-section');
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
      }
    }, 50);
  };

  const handleCategorySelect = (category: any) => {
    if (category === 'About') {
      setIsAboutOpen(true);
      return;
    }
    setIsCartOpen(false);
    setQuickFilter(null);
    setActiveCategory(category);
    scrollToCatalog();
  };

  const handleQuickFilter = (filter: 'Top Jackets' | 'Go-to Fleece' | 'Winter Boots') => {
    setIsCartOpen(false);
    if (quickFilter === filter) {
      setQuickFilter(null);
    } else {
      setQuickFilter(filter);
      scrollToCatalog();
    }
  };

  const handleOpenCart = () => {
    setIsCartOpen((prev) => {
      const next = !prev;
      if (next) {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
      return next;
    });
  };

  const totalCartCount = cart.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <div className="min-h-screen bg-white text-neutral-900 flex flex-col font-sans selection:bg-black selection:text-white">
      
      {/* The North Face Two-Tier Header */}
      <Navbar
        activeCategory={activeCategory}
        onSelectCategory={handleCategorySelect}
        onSelectQuickFilter={handleQuickFilter}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        cartCount={totalCartCount}
        onOpenCart={handleOpenCart}
        onOpenAccount={() => setIsAccountDrawerOpen(true)}
        user={user}
      />

      {/* Main Experience: Desktop Full-Screen CartPage OR Storefront */}
      <main className="flex-1">
        {isCartOpen && (
          <div className="hidden lg:block">
            <CartPage
              items={cart}
              user={user}
              onClose={() => setIsCartOpen(false)}
              onRemoveItem={handleRemoveCartItem}
              onOpenAuth={() => setIsPassModalOpen(true)}
              onSignOut={handleSignOut}
              onOpenPolicies={() => setIsAboutOpen(true)}
              onNotify={showToast}
            />
          </div>
        )}

        <div className={isCartOpen ? 'lg:hidden' : ''}>
          <Motive
            onOpenPass={() => setIsPassModalOpen(true)}
            onAddToCart={handleAddToCart}
            searchQuery={searchQuery}
            activeCategory={activeCategory}
            quickFilter={quickFilter}
            onSelectCategory={handleCategorySelect}
            onSelectQuickFilter={handleQuickFilter}
            savedProductIds={savedProductIds}
            onToggleSave={handleToggleSave}
          />
        </div>
      </main>

      {/* Circular MOTIVE PASS Sign-In Modal */}
      <MotivePassModal
        isOpen={isPassModalOpen}
        onClose={() => setIsPassModalOpen(false)}
        onSignIn={handleSignIn}
      />

      {/* My Account Flyout Drawer */}
      <AccountDrawer
        isOpen={isAccountDrawerOpen}
        onClose={() => setIsAccountDrawerOpen(false)}
        user={user}
        onOpenSignIn={() => setIsPassModalOpen(true)}
        onSignOut={handleSignOut}
        savedCount={savedProductIds.length}
        onViewSaved={() => {
          showToast(`You have ${savedProductIds.length} saved products in your Wishlist`);
        }}
      />

      {/* Mobile Shopping Bag Drawer (Unchanged) */}
      <div className="lg:hidden">
        <CartDrawer
          isOpen={isCartOpen}
          onClose={() => setIsCartOpen(false)}
          items={cart}
          onUpdateQuantity={handleUpdateQuantity}
          onRemoveItem={handleRemoveCartItem}
          onClearCart={handleClearCart}
          user={user}
          onOpenAuth={() => setIsPassModalOpen(true)}
        />
      </div>

      {/* About Modal */}
      <AboutModal
        isOpen={isAboutOpen}
        onClose={() => setIsAboutOpen(false)}
        onOpenPass={() => setIsPassModalOpen(true)}
      />

      {/* Toast Feedback */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 bg-black text-white border border-neutral-800 px-4 py-3 rounded-none shadow-2xl flex items-center gap-3 text-xs font-mono animate-in slide-in-from-bottom-3 duration-150">
          <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
          <span>{toastMessage}</span>
        </div>
      )}

    </div>
  );
}
