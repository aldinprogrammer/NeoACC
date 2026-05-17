import { ProductGrid } from '@/components/home/ProductGrid';
import { dummyProducts } from '@/lib/data';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Semua Produk',
  description: 'Telusuri koleksi lengkap akun digital premium kami. Capcut Pro, Supergrok, Gemini Pro, ChatGPT Pro, dan lainnya.',
};

export default async function ProductsPage({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  const { kat } = await searchParams;
  const categoryParam = Array.isArray(kat) ? kat[0] : kat;

  let filteredProducts = dummyProducts;

  if (categoryParam) {
    if (categoryParam === 'best-seller') {
      filteredProducts = dummyProducts.filter((p) => p.isBestSeller);
    } else if (categoryParam === 'promo') {
      filteredProducts = dummyProducts.filter((p) => (p.originalPrice ?? 0) > p.price);
    } else {
      filteredProducts = dummyProducts.filter((p) => p.category === categoryParam);
    }
  }

  const title = categoryParam 
    ? `Kategori: ${categoryParam.charAt(0).toUpperCase() + categoryParam.slice(1).replace('-', ' ')}` 
    : 'Semua Produk';

  return (
    <div className="bg-gray-50 min-h-screen pt-8 pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-8">
        <h1 className="text-3xl font-serif font-bold text-gray-900">{title}</h1>
        <p className="mt-2 text-gray-600">
          {categoryParam ? `Menampilkan produk dalam kategori ${categoryParam}` : 'Temukan aset digital terbaik untuk kebutuhan Anda.'}
        </p>
      </div>
      
      {filteredProducts.length > 0 ? (
        <ProductGrid 
          products={filteredProducts} 
          title="" 
        />
      ) : (
        <div className="max-w-7xl mx-auto px-4 py-20 text-center">
          <p className="text-gray-500 text-lg">Tidak ada produk ditemukan dalam kategori ini.</p>
        </div>
      )}
    </div>
  );
}
