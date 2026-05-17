'use client';

import { CheckoutForm } from '@/components/checkout/CheckoutForm';
import { OrderSummary } from '@/components/checkout/OrderSummary';
import { useCartStore } from '@/store/cartStore';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { useEffect, useState } from 'react';

export default function CheckoutPage() {
  const items = useCartStore(state => state.items);
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    const handle = requestAnimationFrame(() => setIsMounted(true));
    return () => cancelAnimationFrame(handle);
  }, []);

  if (!isMounted) return null;

  if (items.length === 0) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center px-4">
        <div className="h-24 w-24 bg-gray-100 rounded-full flex items-center justify-center mb-6">
          <svg className="h-12 w-12 text-gray-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"></path>
            <line x1="3" y1="6" x2="21" y2="6"></line>
            <path d="M16 10a4 4 0 0 1-8 0"></path>
          </svg>
        </div>
        <h2 className="text-2xl font-bold tracking-tight text-gray-900 mb-2">Keranjang Kosong</h2>
        <p className="text-gray-500 mb-8 text-center max-w-md">Tambahkan produk digital ke keranjang belanja Anda sebelum melanjutkan ke pembayaran.</p>
        <Link href="/produk" className="text-peach font-medium hover:text-peach-hover flex items-center transition-colors">
          <ArrowLeft className="mr-2 h-4 w-4" /> Kembali Belanja
        </Link>
      </div>
    );
  }

  return (
    <div className="bg-white min-h-screen">
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-16 lg:px-8">
        
        <Link href="/produk" className="inline-flex items-center text-sm font-medium text-gray-500 hover:text-gray-900 mb-8 transition-colors">
          <ArrowLeft className="mr-2 h-4 w-4" />
          Kesan Belanja
        </Link>

        <div className="lg:grid lg:grid-cols-12 lg:gap-x-12 xl:gap-x-16">
          <div className="lg:col-span-7">
            <CheckoutForm />
          </div>

          <div className="mt-10 lg:col-span-5 lg:mt-0">
            <OrderSummary />
          </div>
        </div>
      </div>
    </div>
  );
}
