'use client';

import { Palette, Music, GraduationCap, Cpu, Zap, Star, Wifi, Film } from 'lucide-react';
import Link from 'next/link';
import { motion } from 'motion/react';

const categories = [
  { name: 'Editing', icon: Palette, slug: 'editing', bgColor: 'bg-indigo-100', textColor: 'text-indigo-600' },
  { name: 'Musik Premium', icon: Music, slug: 'musik', bgColor: 'bg-pink-100', textColor: 'text-pink-600' },
  { name: 'Edukasi Pro', icon: GraduationCap, slug: 'edukasi', bgColor: 'bg-amber-100', textColor: 'text-amber-600' },
  { name: 'AI Tools', icon: Cpu, slug: 'ai-tools', bgColor: 'bg-cyan-100', textColor: 'text-cyan-600' },
  { name: 'Film', icon: Film, slug: 'film', bgColor: 'bg-red-100', textColor: 'text-red-600' },
  { name: 'Paket Data', icon: Wifi, slug: 'paket-data', bgColor: 'bg-green-100', textColor: 'text-green-600' },
  { name: 'Paling Laris', icon: Star, slug: 'best-seller', bgColor: 'bg-orange-100', textColor: 'text-orange-600' },
  { name: 'Promo Kilat', icon: Zap, slug: 'promo', bgColor: 'bg-rose-100', textColor: 'text-rose-600' },
];

export function FeaturedCategories() {
  return (
    <section id="kategori" className="py-16 bg-[#FDFBF7] border-b border-orange-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <motion.h2 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="text-3xl font-serif font-bold text-gray-900 mb-2"
          >
            Kategori <span className="text-peach">Pilihan</span>
          </motion.h2>
          <p className="text-gray-500">Pilih kategori akun premium yang kamu butuhkan hari ini</p>
        </div>
        
        <div className="flex overflow-x-auto pb-6 hide-scrollbar sm:grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6 sm:overflow-visible">
          {categories.map((category, index) => {
            const Icon = category.icon;
            return (
              <motion.div
                key={category.slug}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ 
                  duration: 0.5, 
                  delay: index * 0.1,
                  type: "spring",
                  stiffness: 100
                }}
                className="flex-shrink-0 w-40 sm:w-auto"
              >
                <Link 
                  href={`/produk?kat=${category.slug}`}
                  className="group flex flex-col items-center justify-center p-8 bg-white rounded-[2.5rem] border-2 border-transparent shadow-sm hover:shadow-xl hover:shadow-peach/10 transition-all duration-500 hover:-translate-y-2 hover:border-peach/20"
                >
                  <motion.div 
                    whileHover={{ rotate: [0, -10, 10, -10, 0] }}
                    transition={{ duration: 0.5 }}
                    className={`h-20 w-20 rounded-3xl flex items-center justify-center mb-5 transition-colors ${category.bgColor} ${category.textColor} group-hover:bg-peach group-hover:text-white`}
                  >
                    <Icon className="h-10 w-10 stroke-[1.5]" />
                  </motion.div>
                  <span className="text-base font-bold text-gray-800 group-hover:text-peach transition-colors">{category.name}</span>
                  <div className="mt-2 w-0 h-1 bg-peach rounded-full group-hover:w-8 transition-all duration-300"></div>
                </Link>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
