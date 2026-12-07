import { useEffect, useState } from 'react';
import { MotionConfig } from 'motion/react';
import { Navbar, type PageRoute } from './components/Navbar';
import { Footer } from './components/Footer';
import { CartDrawer, type CartEntry } from './components/CartDrawer';
import { HomePage } from './pages/HomePage';
import { MenuPage } from './pages/MenuPage';
import { StoryPage } from './pages/StoryPage';
import { ContactPage } from './pages/ContactPage';
import type { MenuItem } from './data/oskData';

function getInitialRoute(): PageRoute {
  const hash = window.location.hash.replace('#', '');
  if (hash === 'menu' || hash === 'story' || hash === 'contact' || hash === 'home') {
    return hash;
  }
  return 'home';
}

export default function App() {
  const [activePage, setActivePage] = useState<PageRoute>(getInitialRoute);
  const [cart, setCart] = useState<Record<string, CartEntry>>({});
  const [cartOpen, setCartOpen] = useState(false);

  useEffect(() => {
    const onHashChange = () => {
      setActivePage(getInitialRoute());
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const handleNavigate = (page: PageRoute) => {
    setActivePage(page);
    window.location.hash = page;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleAdd = (item: MenuItem) => {
    setCart((prev) => {
      const existing = prev[item.id];
      return {
        ...prev,
        [item.id]: {
          item,
          quantity: existing ? existing.quantity + 1 : 1,
        },
      };
    });
  };

  const handleUpdateQty = (id: string, delta: number) => {
    setCart((prev) => {
      const existing = prev[id];
      if (!existing) return prev;
      const nextQty = existing.quantity + delta;
      if (nextQty <= 0) {
        const clone = { ...prev };
        delete clone[id];
        return clone;
      }
      return {
        ...prev,
        [id]: { ...existing, quantity: nextQty },
      };
    });
  };

  const handleClearCart = () => {
    setCart({});
  };

  const getQuantity = (id: string) => cart[id]?.quantity ?? 0;
  const cartEntries = Object.values(cart);
  const totalCartCount = cartEntries.reduce((sum, e) => sum + e.quantity, 0);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen flex flex-col bg-[#FAF7F0] text-[#161210]">
        <Navbar
          activePage={activePage}
          onNavigate={handleNavigate}
          cartCount={totalCartCount}
          onOpenCart={() => setCartOpen(true)}
        />

        <main className="flex-1">
          {activePage === 'home' && (
            <HomePage
              onNavigate={handleNavigate}
              getQuantity={getQuantity}
              onAdd={handleAdd}
              onUpdateQty={handleUpdateQty}
            />
          )}
          {activePage === 'menu' && (
            <MenuPage
              getQuantity={getQuantity}
              onAdd={handleAdd}
              onUpdateQty={handleUpdateQty}
            />
          )}
          {activePage === 'story' && <StoryPage onNavigate={handleNavigate} />}
          {activePage === 'contact' && <ContactPage />}
        </main>

        <Footer onNavigate={handleNavigate} />

        <CartDrawer
          isOpen={cartOpen}
          onClose={() => setCartOpen(false)}
          entries={cartEntries}
          onUpdateQty={handleUpdateQty}
          onClearCart={handleClearCart}
          onBrowseMenu={() => handleNavigate('menu')}
        />
      </div>
    </MotionConfig>
  );
}
