'use client';

import { Product } from '@/types';
import { formatRupiah } from '@/lib/utils';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { StarRating } from '@/components/ui/StarRating';
import { ShoppingCart, Check, Info } from 'lucide-react';
import { useCartStore } from '@/store/cartStore';
import { useRouter } from 'next/navigation';
import { useState } from 'react';

export function ProductDetail({ product }: { product: Product }) {
  const addItem = useCartStore(state => state.addItem);
  const router = useRouter();
  const [isAdded, setIsAdded] = useState(false);

  const handleAddToCart = () => {
    addItem({
      id: product.id,
      name: product.name,
      price: product.price,
      quantity: 1,
      image: product.image,
      slug: product.slug,
    });
    
    setIsAdded(true);
    setTimeout(() => setIsAdded(false), 2000);
  };

  const handleBuyNow = () => {
    addItem({
      id: product.id,
      name: product.name,
      price: product.price,
      quantity: 1,
      image: product.image,
      slug: product.slug,
    });
    router.push('/checkout');
  };

  return (
    <div className="flex flex-col">
      <div className="mb-6">
        <div className="flex items-center gap-3 mb-4">
          <Badge variant="default" className="uppercase tracking-wider">{product.category}</Badge>
          {product.isBestSeller && <Badge variant="warning">Best Seller</Badge>}
        </div>
        
        <h1 className="text-3xl font-serif font-bold text-gray-900 sm:text-4xl leading-tight mb-4">
          {product.name}
        </h1>
        
        <div className="flex items-center gap-4">
          <StarRating rating={product.rating} reviews={product.reviewsCount} />
          <span className="text-gray-300">|</span>
          <span className="text-sm text-green-600 font-medium">✨ Ready & Instan</span>
        </div>
      </div>

      <div className="border-t border-b border-gray-100 py-6 mb-6">
        <h2 className="sr-only">Product information</h2>
        <div className="flex items-end gap-3 mb-2">
          <p className="text-4xl font-bold text-gray-900 tracking-tight">
            {formatRupiah(product.price)}
          </p>
          {product.originalPrice && (
            <p className="text-lg text-gray-400 line-through mb-1">
              {formatRupiah(product.originalPrice)}
            </p>
          )}
        </div>
        {product.originalPrice && (
          <p className="text-sm font-medium text-peach">
            Anda hemat {formatRupiah(product.originalPrice - product.price)}!
          </p>
        )}
      </div>

      <div className="mb-6">
        <h3 className="sr-only">Description</h3>
        <p className="text-base text-gray-600 leading-relaxed">
          {product.description}
        </p>
      </div>

      {product.features && product.features.length > 0 && (
        <div className="mb-8">
          <h3 className="text-sm font-medium text-gray-900 mb-4 uppercase tracking-wider">Apa yang Anda dapatkan:</h3>
          <ul className="space-y-3">
            {product.features.map((feature, index) => (
              <li key={index} className="flex items-start">
                <Check className="h-5 w-5 text-green-500 shrink-0 mr-3" />
                <span className="text-gray-600">{feature}</span>
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Trust & Guarantee info */}
      <div className="bg-gray-50 rounded-xl p-4 mb-8 flex gap-3 items-start border border-gray-100">
        <Info className="h-5 w-5 text-blue-500 shrink-0 mt-0.5" />
        <div className="text-sm text-gray-600">
          <p className="font-medium text-gray-900 mb-1">Pengiriman Digital Instan</p>
          <p>Setelah pembayaran via QRIS berhasil, Anda akan langsung mendapatkan akses download dan link juga dikirimkan ke email Anda.</p>
        </div>
      </div>

      <div className="flex flex-col sm:flex-row gap-4 mt-auto">
        <Button 
          variant="outline" 
          size="lg" 
          className="flex-1 rounded-xl"
          onClick={handleAddToCart}
          disabled={isAdded}
        >
          {isAdded ? (
            <span className="flex items-center text-green-600">
              <Check className="mr-2 h-5 w-5" /> Ditambahkan
            </span>
          ) : (
            <span className="flex items-center">
              <ShoppingCart className="mr-2 h-5 w-5" /> Tambah Keranjang
            </span>
          )}
        </Button>
        <Button 
          variant="primary" 
          size="lg" 
          className="flex-1 rounded-xl shadow-lg shadow-peach/30"
          onClick={handleBuyNow}
        >
          Beli Sekarang
        </Button>
      </div>

      {/* Sticky mobile button */}
      <div className="sm:hidden fixed bottom-16 left-0 right-0 p-4 bg-white border-t border-gray-200 z-30 shadow-[0_-10px_20px_-10px_rgba(0,0,0,0.1)]">
        <Button 
          variant="primary" 
          size="lg" 
          className="w-full rounded-full shadow-lg shadow-peach/30"
          onClick={handleBuyNow}
        >
          Beli Sekarang • {formatRupiah(product.price)}
        </Button>
      </div>
    </div>
  );
}
