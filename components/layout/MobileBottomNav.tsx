'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Home, Package, ShoppingCart, Truck } from 'lucide-react';
import { useCartStore } from '@/store/cartStore';
import { useEffect, useState } from 'react';

export function MobileBottomNav() {
  const pathname = usePathname();
  const setIsOpen = useCartStore((state) => state.setIsOpen);
  const totalItems = useCartStore((state) => state.getTotalItems());
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    const handle = requestAnimationFrame(() => setIsClient(true));
    return () => cancelAnimationFrame(handle);
  }, []);

  const navItems = [
    { name: 'Home', href: '/', icon: Home },
    { name: 'Produk', href: '/produk', icon: Package },
    { name: 'Pesanan', href: '/pesanan', icon: Truck },
  ];

  return (
    <div className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-white border-t border-gray-200 safe-area-pb">
      <div className="flex justify-around items-center h-16">
        {navItems.map((item) => {
          const isActive = pathname === item.href;
          const Icon = item.icon;
          
          return (
            <Link 
              key={item.href} 
              href={item.href}
              className={`flex flex-col items-center justify-center w-full h-full space-y-1 ${isActive ? 'text-peach' : 'text-gray-500'}`}
            >
              <Icon className={`h-5 w-5 ${isActive ? 'fill-current' : ''}`} />
              <span className="text-[10px] font-medium">{item.name}</span>
            </Link>
          );
        })}
        
        <button 
          onClick={() => setIsOpen(true)}
          className="flex flex-col items-center justify-center w-full h-full space-y-1 text-gray-500 hover:text-peach"
        >
          <div className="relative">
            <ShoppingCart className="h-5 w-5" />
            {isClient && totalItems > 0 && (
              <span className="absolute -top-1 -right-2 inline-flex items-center justify-center px-1.5 py-0.5 text-[10px] font-bold leading-none text-white transform bg-peach rounded-full">
                {totalItems}
              </span>
            )}
          </div>
          <span className="text-[10px] font-medium">Cart</span>
        </button>
      </div>
    </div>
  );
}
