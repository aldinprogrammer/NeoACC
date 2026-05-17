'use client';

import { Fragment, useEffect, useState } from 'react';
import { X, ShoppingBag } from 'lucide-react';
import { useCartStore } from '@/store/cartStore';
import { CartItem } from './CartItem';
import { Button } from '@/components/ui/Button';
import { formatRupiah } from '@/lib/utils';
import { useRouter } from 'next/navigation';

export function CartDrawer() {
  const isOpen = useCartStore((state) => state.isOpen);
  const setIsOpen = useCartStore((state) => state.setIsOpen);
  const items = useCartStore((state) => state.items);
  const getTotalPrice = useCartStore((state) => state.getTotalPrice);
  const router = useRouter();
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    const handle = requestAnimationFrame(() => setIsMounted(true));
    return () => cancelAnimationFrame(handle);
  }, []);

  if (!isMounted) return null;

  return (
    <>
      {/* Backdrop */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-50 transition-opacity" 
          onClick={() => setIsOpen(false)}
        />
      )}

      {/* Drawer */}
      <div 
        className={`fixed inset-y-0 right-0 z-50 w-full md:w-[400px] bg-white shadow-xl transform transition-transform duration-300 ease-in-out flex flex-col ${isOpen ? 'translate-x-0' : 'translate-x-full'}`}
      >
        <div className="flex items-center justify-between px-4 py-6 border-b sm:px-6">
          <h2 className="text-lg font-medium text-gray-900 flex items-center">
            <ShoppingBag className="mr-2 h-5 w-5" />
            Keranjang Belanja
          </h2>
          <button
            type="button"
            className="-m-2 p-2 text-gray-400 hover:text-gray-500"
            onClick={() => setIsOpen(false)}
          >
            <span className="sr-only">Tutup</span>
            <X className="h-6 w-6" aria-hidden="true" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-4 py-6 sm:px-6">
          {items.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center">
              <div className="h-20 w-20 bg-gray-100 rounded-full flex items-center justify-center mb-4">
                <ShoppingBag className="h-10 w-10 text-gray-400" />
              </div>
              <p className="text-gray-500 mb-4">Keranjang Anda masih kosong.</p>
              <Button onClick={() => { setIsOpen(false); router.push('/produk'); }}>
                Mulai Belanja
              </Button>
            </div>
          ) : (
            <div className="flow-root">
              <ul role="list" className="-my-6 divide-y divide-gray-200">
                {items.map((item) => (
                  <li key={item.id}>
                    <CartItem item={item} />
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        {items.length > 0 && (
          <div className="border-t border-gray-200 px-4 py-6 sm:px-6 bg-gray-50">
            <div className="flex justify-between text-base font-medium text-gray-900 mb-4">
              <p>Subtotal</p>
              <p>{formatRupiah(getTotalPrice())}</p>
            </div>
            <p className="mt-0.5 text-sm text-gray-500 mb-6">
              Biaya admin QRIS akan dihitung saat checkout.
            </p>
            <div className="mt-6">
              <Button 
                className="w-full" 
                size="lg"
                onClick={() => {
                  setIsOpen(false);
                  router.push('/checkout');
                }}
              >
                Checkout Sekarang
              </Button>
            </div>
            <div className="mt-6 flex justify-center text-center text-sm text-gray-500">
              <p>
                atau{' '}
                <button
                  type="button"
                  className="font-medium text-peach hover:text-peach-hover"
                  onClick={() => setIsOpen(false)}
                >
                  Lanjut Belanja<span aria-hidden="true"> &rarr;</span>
                </button>
              </p>
            </div>
          </div>
        )}
      </div>
    </>
  );
}
