import { HeroBanner } from '@/components/home/HeroBanner';
import { FeaturedCategories } from '@/components/home/FeaturedCategories';
import { ProductGrid } from '@/components/home/ProductGrid';
import { TrustBadges } from '@/components/home/TrustBadges';
import { FlashSaleCountdown } from '@/components/home/FlashSaleCountdown';
import { HowToOrder } from '@/components/home/HowToOrder';
import { dummyProducts } from '@/lib/data';

export default function Home() {
  const featuredProducts = dummyProducts.slice(0, 6);

  return (
    <div className="flex flex-col min-h-screen">
      {/* Sticky Promo Banner */}
      <div className="bg-peach text-white px-4 py-2 text-center text-sm font-medium sticky top-0 z-50 flex items-center justify-center gap-2">
        <span className="animate-pulse">🔥</span> 
        Flash Sale berakhir dalam: <FlashSaleCountdown />
      </div>
      
      <HeroBanner />
      <FeaturedCategories />
      <ProductGrid products={featuredProducts} title="Pilihan Populer" />
      <HowToOrder />
      <TrustBadges />
    </div>
  );
}
