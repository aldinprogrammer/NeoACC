import { getProductBySlug, dummyProducts } from '@/lib/data';
import { notFound } from 'next/navigation';
import { ProductImageGallery } from '@/components/product/ProductImageGallery';
import { ProductDetail } from '@/components/product/ProductDetail';
import { ProductGrid } from '@/components/home/ProductGrid';
import { CekAreaXl } from '@/components/product/CekAreaXl';
import { Metadata } from 'next';

// Generate static params for SSG
export async function generateStaticParams() {
  return dummyProducts.map((product) => ({
    slug: product.slug,
  }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const resolvedParams = await params;
  const product = getProductBySlug(resolvedParams.slug);
  
  if (!product) return {};
  
  return {
    title: product.name,
    description: product.description.slice(0, 155),
    openGraph: {
      images: [product.image],
    },
  };
}

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const resolvedParams = await params;
  const product = getProductBySlug(resolvedParams.slug);

  if (!product) {
    notFound();
  }

  const relatedProducts = dummyProducts
    .filter(p => p.category === product.category && p.id !== product.id)
    .slice(0, 3);

  return (
    <div className="bg-white">
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-16 lg:px-8">
        <div className="lg:grid lg:grid-cols-2 lg:items-start lg:gap-x-12 xl:gap-x-16">
          {/* Image Gallery */}
          <div className="w-full h-full">
            <ProductImageGallery images={product.images || [product.image]} title={product.name} />
          </div>

          {/* Product Info */}
          <div className="mt-10 px-4 sm:px-0 lg:mt-0">
            {product.slug === 'paket-data-xl-axis-murah' && <CekAreaXl />}
            <ProductDetail product={product} />
          </div>
        </div>
        
        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <div className="mt-24 sm:mt-32">
            <ProductGrid products={relatedProducts} title="Produk Serupa" />
          </div>
        )}
      </div>
    </div>
  );
}
