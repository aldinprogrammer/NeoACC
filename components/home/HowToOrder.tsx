'use client';

import { motion } from 'motion/react';
import Image from 'next/image';
import { 
  ShoppingBag, 
  ShoppingCart, 
  CreditCard, 
  Clipboard, 
  QrCode, 
  Search,
  ArrowRight
} from 'lucide-react';

const steps = [
  {
    title: 'Pilih Produk',
    description: 'Cari dan pilih akun premium yang Anda butuhkan.',
    icon: ShoppingBag,
    color: 'bg-blue-100 text-blue-600',
  },
  {
    title: 'Ke Keranjang',
    description: 'Masukkan produk pilihan Anda ke dalam keranjang belanja.',
    icon: ShoppingCart,
    color: 'bg-purple-100 text-purple-600',
  },
  {
    title: 'Checkout',
    description: 'Lengkapi formulir pesanan dengan data yang benar.',
    icon: CreditCard,
    color: 'bg-green-100 text-green-600',
  },
  {
    title: 'Salin Order ID',
    description: 'Catat atau salin Order ID Anda untuk pelacakan.',
    icon: Clipboard,
    color: 'bg-orange-100 text-orange-600',
  },
  {
    title: 'Bayar via QRIS',
    description: 'Scan kode QRIS yang muncul menggunakan dompet digital Anda.',
    icon: QrCode,
    color: 'bg-red-100 text-red-600',
  },
  {
    title: 'Lacak Pesanan',
    description: 'Gunakan Order ID untuk memantau status aktivasi akun.',
    icon: Search,
    color: 'bg-indigo-100 text-indigo-600',
  },
];

export function HowToOrder() {
  return (
    <section className="py-20 bg-[#FAF7F2]" id="cara-order">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-block px-4 py-1.5 mb-4 rounded-full bg-peach/10 text-peach text-sm font-bold tracking-wide uppercase"
          >
            Langkah-langkah
          </motion.div>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl md:text-4xl font-serif font-bold text-gray-900 mb-4"
          >
            Cara Pemesanan di <span className="text-peach">NeoAcc</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-gray-600"
          >
            Proses mudah dan otomatis, nikmati akun premium Anda dalam hitungan menit.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {steps.map((step, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ 
                delay: index * 0.1,
                type: "spring",
                stiffness: 100
              }}
              whileHover={{ 
                y: -10,
                transition: { duration: 0.2 }
              }}
              className="bg-white p-8 rounded-3xl shadow-sm border border-orange-50 relative group"
            >
              <div className={`w-16 h-16 ${step.color} rounded-2xl flex items-center justify-center mb-6 transform group-hover:rotate-6 transition-transform duration-300`}>
                <step.icon className="w-8 h-8" />
              </div>
              
              <div className="absolute top-8 right-8 text-4xl font-serif italic text-gray-100 group-hover:text-peach transition-colors duration-300">
                0{index + 1}
              </div>

              <h3 className="text-xl font-bold text-gray-900 mb-3">{step.title}</h3>
              <p className="text-gray-500 text-sm leading-relaxed">
                {step.description}
              </p>

              {index < steps.length - 1 && (
                <div className="hidden lg:block absolute -right-6 top-1/2 -translate-y-1/2 z-10 text-orange-200">
                  {(index + 1) % 3 !== 0 && (
                    <ArrowRight className="w-6 h-6 animate-pulse" />
                  )}
                </div>
              )}
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.6 }}
          className="mt-20 text-center"
        >
          <div className="p-1 px-1 bg-white rounded-full inline-flex md:items-center shadow-lg shadow-peach/10 border border-peach/20">
             <div className="flex -space-x-2 px-4">
                {[1, 2, 3, 4].map((i) => (
                   <div key={i} className="w-8 h-8 rounded-full border-2 border-white bg-gray-200 overflow-hidden relative">
                      <Image 
                        src={`https://i.pravatar.cc/100?u=${i + 10}`} 
                        alt="User" 
                        fill
                        className="object-cover"
                        referrerPolicy="no-referrer"
                      />
                   </div>
                ))}
             </div>
             <p className="text-sm font-medium text-gray-700 py-3 pr-6">
               Gabung dengan <span className="font-bold text-peach">1,200+</span> pelanggan puas lainnya!
             </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
