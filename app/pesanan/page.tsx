'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/Button';
import { Search, Package } from 'lucide-react';

export default function OrderSearchPage() {
  const router = useRouter();
  const [orderQuery, setOrderQuery] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!orderQuery.trim()) return;

    setLoading(true);
    setError(null);

    // In a real app, if it's an email it would call an API.
    // For now we just assume it's an order ID and redirect.
    if (orderQuery.includes('@')) {
       // Mock for email search
       setError('Pencarian dengan email belum tersedia. Silakan masukkan Kode Pesanan (contoh: LMN-12345).');
       setLoading(false);
    } else {
       router.push(`/pesanan/${orderQuery}`);
    }
  };

  return (
    <div className="bg-gray-50 min-h-[calc(100vh-200px)] py-16">
      <div className="max-w-xl mx-auto px-4 sm:px-6">
        
        <div className="text-center mb-10">
          <div className="mx-auto h-16 w-16 bg-peach/10 text-peach rounded-full flex items-center justify-center mb-6">
            <Package className="h-8 w-8" />
          </div>
          <h1 className="text-3xl font-serif font-bold text-gray-900 mb-4">Lacak Pesanan</h1>
          <p className="text-gray-600">
            Masukkan Kode Pesanan (Order ID) yang Anda terima di email atau layar pembayaran untuk melihat status produk Anda.
          </p>
        </div>

        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 md:p-8">
          <form onSubmit={handleSearch} className="space-y-6">
            <div>
              <label htmlFor="orderQuery" className="block text-sm font-medium text-gray-700 mb-2">
                Kode Pesanan
              </label>
              <div className="relative">
                <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-4">
                  <Search className="h-5 w-5 text-gray-400" aria-hidden="true" />
                </div>
                <input
                  type="text"
                  name="orderQuery"
                  id="orderQuery"
                  value={orderQuery}
                  onChange={(e) => setOrderQuery(e.target.value)}
                  className="block w-full rounded-xl border-0 py-4 pl-11 pr-4 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-peach outline-none"
                  placeholder="Contoh: LMN-17002012"
                />
              </div>
              {error && <p className="mt-2 text-sm text-red-600">{error}</p>}
            </div>

            <Button 
              type="submit" 
              className="w-full rounded-xl" 
              size="lg"
              isLoading={loading}
              disabled={!orderQuery.trim()}
            >
              Cari Pesanan
            </Button>
          </form>
        </div>
        
        <div className="mt-8 text-center text-sm text-gray-500">
          <p>Jika Anda tidak menerima email Kode Pesanan setelah transaksi berhasil, silakan <a href="#" className="font-medium text-peach hover:underline">hubungi support kami</a>.</p>
        </div>
      </div>
    </div>
  );
}
