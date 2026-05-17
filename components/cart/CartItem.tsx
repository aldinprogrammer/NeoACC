import Image from 'next/image';
import { Minus, Plus, Trash2 } from 'lucide-react';
import { useCartStore } from '@/store/cartStore';
import { CartItem as CartItemType } from '@/types';
import { formatRupiah } from '@/lib/utils';
import Link from 'next/link';

export function CartItem({ item }: { item: CartItemType }) {
  const updateQuantity = useCartStore((state) => state.updateQuantity);
  const removeItem = useCartStore((state) => state.removeItem);

  return (
    <div className="flex py-6">
      <div className="h-24 w-24 flex-shrink-0 overflow-hidden rounded-md border border-gray-200 relative">
        <Image
          src={item.image}
          alt={item.name}
          fill
          className="object-cover object-center"
        />
      </div>

      <div className="ml-4 flex flex-1 flex-col justify-between">
        <div>
          <div className="flex justify-between text-base font-medium text-gray-900">
            <h3 className="line-clamp-2 pr-4">
              <Link href={`/produk/${item.slug}`}>{item.name}</Link>
            </h3>
            <p className="ml-4 whitespace-nowrap">{formatRupiah(item.price)}</p>
          </div>
        </div>
        <div className="flex flex-1 items-end justify-between text-sm">
          <div className="flex items-center border border-gray-200 rounded-md">
            <button
              type="button"
              className="px-2 py-1 text-gray-500 hover:text-gray-700"
              onClick={() => updateQuantity(item.id, Math.max(1, item.quantity - 1))}
            >
              <Minus className="h-4 w-4" />
            </button>
            <span className="px-2 font-medium text-gray-900">{item.quantity}</span>
            <button
              type="button"
              className="px-2 py-1 text-gray-500 hover:text-gray-700"
              onClick={() => updateQuantity(item.id, item.quantity + 1)}
            >
              <Plus className="h-4 w-4" />
            </button>
          </div>

          <div className="flex">
            <button
              type="button"
              className="font-medium text-red-600 hover:text-red-500 flex items-center"
              onClick={() => removeItem(item.id)}
            >
              <Trash2 className="h-4 w-4 mr-1" />
              <span>Hapus</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
