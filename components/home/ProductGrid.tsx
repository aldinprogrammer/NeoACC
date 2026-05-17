'use client';

import { Product } from "@/types";
import { ProductCard } from "@/components/product/ProductCard";
import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { motion } from "motion/react";

export function ProductGrid({ products, title = "Produk Unggulan" }: { products: Product[], title?: string }) {
  return (
    <section className="py-16 bg-white sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex items-end justify-between mb-10">
          <div>
            <h2 className="text-3xl font-serif font-bold tracking-tight text-gray-900 sm:text-4xl">
              {title}
            </h2>
            <p className="mt-4 text-base text-gray-500 max-w-2xl">
              Pilihan produk digital terbaik dengan kualitas premium untuk meningkatkan produktivitas Anda.
            </p>
          </div>
          <Link href="/produk" className="hidden sm:flex items-center text-sm font-semibold text-peach hover:text-peach-hover transition-colors">
            Lihat Semua <ArrowRight className="ml-1 h-4 w-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-y-10 gap-x-6 sm:grid-cols-2 lg:grid-cols-3 xl:gap-x-8">
          {products.map((product, index) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <ProductCard product={product} />
            </motion.div>
          ))}
        </div>
        
        <div className="mt-12 text-center sm:hidden">
          <Link href="/produk" className="inline-flex items-center text-sm font-semibold text-peach hover:text-peach-hover transition-colors">
            Lihat Semua Produk <ArrowRight className="ml-1 h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
