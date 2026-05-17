'use client';

import Link from 'next/link';
import { ShoppingCart, Search, Menu, Home, Package, Truck } from 'lucide-react';
import { useCartStore } from '@/store/cartStore';
import { useEffect, useState } from 'react';

export function Navbar() {
  const totalItems = useCartStore((state) => state.getTotalItems());
  const setIsOpen = useCartStore((state) => state.setIsOpen);
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    const handle = requestAnimationFrame(() => setIsClient(true));
    return () => cancelAnimationFrame(handle);
  }, []);

  return (
    <nav className="sticky top-0 z-40 w-full bg-cream/90 backdrop-blur-md border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          {/* Mobile menu button */}
          <div className="flex items-center md:hidden">
            <button className="text-dark hover:text-peach transition-colors">
              <Menu className="h-6 w-6" />
            </button>
          </div>

          {/* Logo */}
          <div className="flex-shrink-0 flex items-center justify-center flex-1 md:flex-none md:justify-start">
            <Link href="/" className="font-serif text-2xl font-bold tracking-tight text-dark">
              NeoAcc.
            </Link>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex ml-10 space-x-8">
            <Link href="/" className="flex items-center gap-1.5 text-sm font-medium text-dark hover:text-peach transition-colors">
              <Home className="h-4 w-4" />
              Home
            </Link>
            <Link href="/produk" className="flex items-center gap-1.5 text-sm font-medium text-gray-600 hover:text-peach transition-colors">
              <Package className="h-4 w-4" />
              Produk
            </Link>
            <Link href="/pesanan" className="flex items-center gap-1.5 text-sm font-medium text-gray-600 hover:text-peach transition-colors">
              <Truck className="h-4 w-4" />
              Lacak Pesanan
            </Link>
          </div>

          {/* Action Icons */}
          <div className="flex items-center space-x-4">
            <button className="text-dark hover:text-peach transition-colors p-2 hidden sm:block">
              <Search className="h-5 w-5" />
            </button>
            <button 
              className="text-dark hover:text-peach transition-colors p-2 relative"
              onClick={() => setIsOpen(true)}
              aria-label="Keranjang Belanja"
            >
              <ShoppingCart className="h-5 w-5" />
              {isClient && totalItems > 0 && (
                <span className="absolute top-0 right-0 inline-flex items-center justify-center px-1.5 py-0.5 text-xs font-bold leading-none text-white transform translate-x-1/4 -translate-y-1/4 bg-peach rounded-full">
                  {totalItems}
                </span>
              )}
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
}
