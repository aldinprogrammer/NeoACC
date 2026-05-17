'use client';

import { motion } from 'motion/react';
import { ShieldCheck, Zap, RefreshCcw, HeadphonesIcon, Heart, Star, Sparkles, Smile } from 'lucide-react';

const badges = [
  {
    name: 'Produk Original',
    description: 'Akun 100% original dan aman bergaransi',
    icon: ShieldCheck,
    color: 'bg-green-100 text-green-600',
    blob: Smile,
  },
  {
    name: 'Aktivasi Instan',
    description: 'Data dikirim via WhatsApp otomatis',
    icon: Zap,
    color: 'bg-yellow-100 text-yellow-600',
    blob: Sparkles,
  },
  {
    name: 'Garansi 30 Hari',
    description: 'Bebas claim jika ada kendala akun',
    icon: RefreshCcw,
    color: 'bg-rose-100 text-rose-600',
    blob: Heart,
  },
  {
    name: 'Support Ramah',
    description: 'Admin standby siap membantu anda',
    icon: HeadphonesIcon,
    color: 'bg-blue-100 text-blue-600',
    blob: Star,
  },
];

export function TrustBadges() {
  return (
    <section className="bg-[#FAF7F2] py-24 border-t border-orange-50 overflow-hidden">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, scale: 0.5 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-peach/10 text-peach text-xs font-bold uppercase tracking-wider mb-4"
          >
            <Sparkles className="w-3.5 h-3.5" />
            Mengapa Memilih Kami
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-4xl font-serif font-bold text-gray-900"
          >
            Layanan <span className="text-peach">Terpercaya</span> & Amanah
          </motion.h2>
        </div>

        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {badges.map((badge, index) => {
            const Icon = badge.icon;
            const BlobIcon = badge.blob;
            return (
              <motion.div
                key={badge.name}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
                whileHover={{ y: -8 }}
                className="group relative bg-white p-8 rounded-[3rem] shadow-sm hover:shadow-xl hover:shadow-peach/5 border border-orange-100/50 transition-all duration-500"
              >
                {/* Decorative blob icon in background */}
                <div className="absolute top-4 right-4 opacity-5 group-hover:opacity-10 transition-opacity">
                   <BlobIcon className="w-12 h-12 rotate-12" />
                </div>

                <div className="flex flex-col items-center text-center">
                  <div className={`flex h-20 w-20 items-center justify-center rounded-[2rem] ${badge.color} mb-8 transform group-hover:rotate-12 transition-transform duration-500 shadow-inner`}>
                    <Icon className="h-10 w-10 stroke-[1.5]" aria-hidden="true" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-peach transition-colors tracking-tight italic md:not-italic">
                    {badge.name}
                  </h3>
                  <p className="text-sm text-gray-500 leading-relaxed max-w-[200px]">
                    {badge.description}
                  </p>
                </div>

                {/* Bottom line decoration */}
                <div className="absolute bottom-6 left-1/2 -translate-x-1/2 w-0 h-1 bg-peach/20 rounded-full group-hover:w-12 transition-all duration-300"></div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
