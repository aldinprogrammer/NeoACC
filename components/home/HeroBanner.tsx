'use client';

import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/Button';
import { motion } from 'motion/react';
import { Star } from 'lucide-react';

export function HeroBanner() {
  return (
    <div className="relative bg-cream overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-y-0 right-0 w-1/2 bg-peach/5 rounded-l-full transform translate-x-1/3 -skew-x-12" />
      
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative pt-16 pb-20 md:pt-24 md:pb-32 lg:flex lg:items-center lg:gap-x-10">
        
        {/* Text Content */}
        <div className="mx-auto max-w-2xl lg:mx-0 lg:flex-auto lg:max-w-xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center space-x-2 bg-white/60 backdrop-blur-sm px-3 py-1 rounded-full text-sm font-medium text-gray-800 mb-6 border border-gray-200">
              <span className="flex items-center text-yellow-500">
                <Star className="h-4 w-4 fill-current mr-1" />
                4.9/5
              </span>
              <span className="text-gray-400">|</span>
              <span>Dari 1.300+ pembeli puas</span>
            </div>

            <h1 className="max-w-lg text-4xl font-serif font-bold tracking-tight text-gray-900 sm:text-6xl mb-6 leading-[1.1]">
              Akun <span className="text-peach">Premium</span> Murah & Terpercaya.
            </h1>
            
            <p className="mt-6 text-lg leading-relaxed text-gray-600 max-w-lg">
              Dapatkan akses Canva Pro, CapCut, Spotify, dan AI tools lainnya dengan harga kaki lima kualitas bintang lima. Proses otomatis via WhatsApp & QRIS, aman anti Hackback dan bergaransi.
            </p>
            
            <div className="mt-10 flex flex-col sm:flex-row items-start sm:items-center gap-4">
              <Link href="/produk">
                <Button size="lg" className="w-full sm:w-auto text-base rounded-full px-8">
                  Mulai Belanja
                </Button>
              </Link>
              <Link href="#kategori">
                <Button variant="ghost" size="lg" className="w-full sm:w-auto text-base rounded-full">
                  Lihat Kategori
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>

        {/* Image Content */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mt-16 sm:mt-24 lg:mt-0 lg:flex-shrink-0 lg:flex-grow flex justify-center relative"
        >
          <div className="relative mx-auto w-full max-w-2xl lg:max-w-none">
             {/* Main Hero Image */}
            <div className="relative aspect-[16/9] md:aspect-[16/10] lg:aspect-[1.5/1] rounded-2xl overflow-hidden transform transition-all duration-500">
              <Image
                src="https://ik.imagekit.io/wubvxpnei/store_header.png"
                alt="Highlight Produk Digital"
                fill
                priority
                className="object-contain lg:object-cover"
                sizes="(max-width: 768px) 100vw, 50vw"
                referrerPolicy="no-referrer"
              />
            </div>
            
            {/* Value Proposition Floating Card */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8, duration: 0.5 }}
              className="absolute -bottom-6 -left-6 md:-left-10 bg-white p-4 rounded-2xl shadow-xl border border-gray-100 flex items-center space-x-4 pr-6"
            >
              <div className="h-12 w-12 bg-green-100 text-green-600 rounded-full flex items-center justify-center font-bold text-xl">
                ⚡
              </div>
              <div>
                <p className="text-sm text-gray-500 font-medium">Aktivasi</p>
                <p className="font-bold text-gray-900">Instan & Bergaransi</p>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
