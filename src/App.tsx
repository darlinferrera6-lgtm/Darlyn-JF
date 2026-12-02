/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { BrandSection } from './components/BrandSection';
import { CartDrawer, type CartItem } from './components/CartDrawer';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { LegalDocumentsSection } from './components/LegalDocumentsSection';
import { LegalProcessSection } from './components/LegalProcessSection';
import { PartnersSection } from './components/PartnersSection';
import { StorefrontSection } from './components/StorefrontSection';
import type { Product } from './data/orythaData';

export default function App() {
  const [cart, setCart] = useState<CartItem[]>([
    {
      id: 'serum',
      name: 'Serum Iluminador ORYTHA',
      price: 1850,
      qty: 1,
    },
  ]);
  const [isCartOpen, setIsCartOpen] = useState(false);

  const totalCount = cart.reduce((sum, item) => sum + item.qty, 0);

  const handleAddToCart = (product: Product) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.id === product.id ? { ...item, qty: item.qty + 1 } : item
        );
      }
      return [
        ...prev,
        {
          id: product.id,
          name: product.cartName,
          price: product.price,
          qty: 1,
        },
      ];
    });
    setIsCartOpen(true);
  };

  const handleIncrement = (id: string) => {
    setCart((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, qty: item.qty + 1 } : item
      )
    );
  };

  const handleDecrement = (id: string) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.id === id ? { ...item, qty: item.qty - 1 } : item
        )
        .filter((item) => item.qty > 0)
    );
  };

  const handleRemove = (id: string) => {
    setCart((prev) => prev.filter((item) => item.id !== id));
  };

  const handleClearCart = () => {
    setCart([]);
  };

  return (
    <div className="min-h-screen flex flex-col bg-light-surface text-light-on-surface">
      <Header cartCount={totalCount} onOpenCart={() => setIsCartOpen(true)} />

      <main className="w-full max-w-7xl mx-auto px-6 py-8 flex flex-col gap-12 flex-1">
        <HeroSection />
        <BrandSection />
        <PartnersSection />
        <LegalDocumentsSection />
        <LegalProcessSection />
        <StorefrontSection onAddToCart={handleAddToCart} />
      </main>

      <Footer />

      <CartDrawer
        isOpen={isCartOpen}
        items={cart}
        onClose={() => setIsCartOpen(false)}
        onIncrement={handleIncrement}
        onDecrement={handleDecrement}
        onRemove={handleRemove}
        onClearCart={handleClearCart}
      />
    </div>
  );
}
