'use client';

import { useState } from 'react';
import { Product } from "@/types";
import { ProductCard } from "@/components/product/ProductCard";
import { ArrowRight, Search } from "lucide-react";
import Link from "next/link";
import { motion } from "motion/react";

export function ProductGrid({ products, title = "Produk Unggulan" }: { products: Product[], title?: string }) {
  const [searchQuery, setSearchQuery] = useState("");

  const filteredProducts = products.filter(product => 
    product.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
    product.description.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <section className="py-16 bg-white sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-10 gap-4">
          <div>
            {title && (
              <h2 className="text-3xl font-serif font-bold tracking-tight text-gray-900 sm:text-4xl">
                {title}
              </h2>
            )}
            <p className="mt-4 text-base text-gray-500 max-w-2xl">
              Pilihan produk digital terbaik dengan kualitas premium untuk meningkatkan produktivitas Anda.
            </p>
          </div>
          <div className="flex items-center gap-4 w-full sm:w-auto">
            <div className="relative w-full sm:w-64">
              <input
                type="text"
                placeholder="Cari produk..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-full focus:outline-none focus:ring-2 focus:ring-peach focus:border-transparent text-sm"
              />
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
            </div>
            {title && (
              <Link href="/produk" className="hidden sm:flex shrink-0 items-center text-sm font-semibold text-peach hover:text-peach-hover transition-colors">
                Lihat Semua <ArrowRight className="ml-1 h-4 w-4" />
              </Link>
            )}
          </div>
        </div>

        {filteredProducts.length > 0 ? (
          <div className="grid grid-cols-1 gap-y-10 gap-x-6 sm:grid-cols-2 lg:grid-cols-3 xl:gap-x-8">
            {filteredProducts.map((product, index) => (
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
        ) : (
          <div className="text-center py-12">
            <p className="text-gray-500">Tidak ada produk yang sesuai dengan pencarian Anda.</p>
          </div>
        )}
        
        {title && filteredProducts.length > 0 && (
          <div className="mt-12 text-center sm:hidden">
            <Link href="/produk" className="inline-flex items-center text-sm font-semibold text-peach hover:text-peach-hover transition-colors">
              Lihat Semua Produk <ArrowRight className="ml-1 h-4 w-4" />
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}

