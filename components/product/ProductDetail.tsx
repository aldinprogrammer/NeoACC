'use client';

import { Product } from '@/types';
import { formatRupiah } from '@/lib/utils';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { StarRating } from '@/components/ui/StarRating';
import { ShoppingCart, Check, Info } from 'lucide-react';
import { useCartStore } from '@/store/cartStore';
import { useRouter } from 'next/navigation';
import { useState, useEffect } from 'react';

export function ProductDetail({ product }: { product: Product }) {
  const addItem = useCartStore(state => state.addItem);
  const router = useRouter();
  const [isAdded, setIsAdded] = useState(false);

  // Variant states
  const [selectedVariantGroupName, setSelectedVariantGroupName] = useState<string | null>(
    product.variantGroups && product.variantGroups.length > 0 ? product.variantGroups[0].name : null
  );

  const selectedVariantGroup = product.variantGroups?.find(g => g.name === selectedVariantGroupName);
  
  const [selectedVariantId, setSelectedVariantId] = useState<string | null>(
    selectedVariantGroup && selectedVariantGroup.variants.length > 0 ? selectedVariantGroup.variants[0].id : null
  );

  const activeVariant = selectedVariantGroup?.variants.find(v => v.id === selectedVariantId);
  const displayPrice = activeVariant ? activeVariant.price : product.price;

  // Update variant when group changes
  const handleGroupChange = (groupName: string) => {
    setSelectedVariantGroupName(groupName);
    const newGroup = product.variantGroups?.find(g => g.name === groupName);
    if (newGroup && newGroup.variants.length > 0) {
      setSelectedVariantId(newGroup.variants[0].id);
    } else {
      setSelectedVariantId(null);
    }
  };

  const handleAddToCart = () => {
    if (product.variantGroups && !activeVariant) return;

    addItem({
      id: activeVariant ? activeVariant.id : product.id,
      name: activeVariant ? `${product.name} - ${activeVariant.name}` : product.name,
      price: displayPrice,
      quantity: 1,
      image: product.image,
      slug: product.slug,
    });
    
    setIsAdded(true);
    setTimeout(() => setIsAdded(false), 2000);
  };

  const handleBuyNow = () => {
    if (product.variantGroups && !activeVariant) return;

    addItem({
      id: activeVariant ? activeVariant.id : product.id,
      name: activeVariant ? `${product.name} - ${activeVariant.name}` : product.name,
      price: displayPrice,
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
            {formatRupiah(displayPrice)}
          </p>
          {product.originalPrice && !activeVariant && (
            <p className="text-lg text-gray-400 line-through mb-1">
              {formatRupiah(product.originalPrice)}
            </p>
          )}
        </div>
        {product.originalPrice && !activeVariant && (
          <p className="text-sm font-medium text-peach">
            Anda hemat {formatRupiah(product.originalPrice - product.price)}!
          </p>
        )}
      </div>

      {product.variantGroups && product.variantGroups.length > 0 && (
        <div className="mb-8 p-5 bg-gray-50 rounded-xl border border-gray-100">
          <div className="mb-5">
            <label className="block text-sm font-medium text-gray-900 mb-2">Pilih Tipe</label>
            <div className="flex flex-wrap gap-2">
              {product.variantGroups.map((group) => (
                <button
                  key={group.name}
                  onClick={() => handleGroupChange(group.name)}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                    selectedVariantGroupName === group.name 
                      ? 'bg-peach text-white' 
                      : 'bg-white border border-gray-200 text-gray-700 hover:bg-gray-100'
                  }`}
                >
                  {group.name}
                </button>
              ))}
            </div>
          </div>
          
          {selectedVariantGroup && (
            <div className="mb-5">
              <label className="block text-sm font-medium text-gray-900 mb-2">Pilih Nominal / Kuota</label>
              <select 
                title="Pilih Nominal/Kuota"
                value={selectedVariantId || ''}
                onChange={(e) => setSelectedVariantId(e.target.value)}
                className="w-full bg-white border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-peach focus:border-peach block p-2.5"
              >
                {selectedVariantGroup.variants.map((v) => (
                  <option key={v.id} value={v.id}>
                    {v.name} - {formatRupiah(v.price)}
                  </option>
                ))}
              </select>
            </div>
          )}

          {activeVariant?.details && (
            <div className="mt-4 p-4 bg-white rounded-lg border border-gray-200 shadow-sm">
              <h4 className="text-xs font-semibold text-gray-900 mb-2 uppercase tracking-wide">Detail Varian:</h4>
              <div className="text-sm text-gray-600 whitespace-pre-wrap">
                {activeVariant.details}
              </div>
            </div>
          )}
        </div>
      )}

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
          <p>Jangan lupa salin ORDER ID untuk pelacakan ORDER. Setelah pembayaran via QRIS berhasil, silahkan langsung konfirmasi via WhatsApp.</p>
        </div>
      </div>

      <div className="flex flex-col sm:flex-row gap-4 mt-auto">
        <Button 
          variant="outline" 
          size="lg" 
          className="flex-1 rounded-xl"
          onClick={handleAddToCart}
          disabled={isAdded || (product.variantGroups !== undefined && activeVariant === undefined)}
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
          disabled={product.variantGroups !== undefined && activeVariant === undefined}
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
          disabled={product.variantGroups !== undefined && activeVariant === undefined}
        >
          Beli Sekarang • {formatRupiah(displayPrice)}
        </Button>
      </div>
    </div>
  );
}
