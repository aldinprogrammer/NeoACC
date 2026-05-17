'use client';

import { useCartStore } from '@/store/cartStore';
import { formatRupiah } from '@/lib/utils';
import Image from 'next/image';

export function OrderSummary() {
  const items = useCartStore(state => state.items);
  const getTotalPrice = useCartStore(state => state.getTotalPrice);
  
  const subtotal = getTotalPrice();
  // Biaya layanan/admin QRIS (contoh: Rp 1.000 atau percentage)
  const appFee = 1000; 
  const total = subtotal + appFee;

  if (items.length === 0) return null;

  return (
    <div className="bg-gray-50 rounded-2xl p-6 lg:p-8 border border-gray-100 sticky top-24">
      <h2 className="text-lg font-medium text-gray-900 mb-6">Ringkasan Pesanan</h2>
      
      <div className="flow-root mb-6 max-h-80 overflow-y-auto pr-2 hide-scrollbar">
        <ul role="list" className="-my-4 divide-y divide-gray-200">
          {items.map((item) => (
            <li key={item.id} className="flex py-4">
              <div className="h-16 w-16 flex-shrink-0 overflow-hidden rounded-md border border-gray-200 relative bg-white">
                <Image
                  src={item.image}
                  alt={item.name}
                  fill
                  className="object-cover object-center"
                />
              </div>

              <div className="ml-4 flex flex-1 flex-col justify-center">
                <div className="flex justify-between text-sm font-medium text-gray-900">
                  <h3 className="line-clamp-2 pr-4">{item.name}</h3>
                  <p className="ml-4 whitespace-nowrap">{formatRupiah(item.price * item.quantity)}</p>
                </div>
                <p className="mt-1 text-sm text-gray-500">Qty: {item.quantity}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>

      <div className="space-y-4 border-t border-gray-200 pt-6">
        <div className="flex items-center justify-between">
          <p className="text-sm text-gray-600">Subtotal</p>
          <p className="text-sm font-medium text-gray-900">{formatRupiah(subtotal)}</p>
        </div>
        <div className="flex items-center justify-between">
          <p className="text-sm text-gray-600 flex items-center">
            Biaya Layanan
          </p>
          <p className="text-sm font-medium text-gray-900">{formatRupiah(appFee)}</p>
        </div>
        <div className="flex items-center justify-between border-t border-gray-200 pt-4">
          <p className="text-base font-bold text-gray-900">Total Pembayaran</p>
          <p className="text-xl font-bold text-peach">{formatRupiah(total)}</p>
        </div>
      </div>
      
      <div className="mt-6 flex items-center justify-center space-x-2 text-sm text-gray-500">
        <svg className="h-5 w-5 text-gray-400" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
          <path fillRule="evenodd" d="M10 1a4.5 4.5 0 00-4.5 4.5V9H5a2 2 0 00-2 2v6a2 2 0 002 2h10a2 2 0 002-2v-6a2 2 0 00-2-2h-.5V5.5A4.5 4.5 0 0010 1zm3 8V5.5a3 3 0 10-6 0V9h6z" clipRule="evenodd" />
        </svg>
        <span>Pembayaran aman dengan QRIS</span>
      </div>
    </div>
  );
}
