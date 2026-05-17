'use client';

import { motion, AnimatePresence } from 'motion/react';
import { useState } from 'react';
import { ChevronDown, HelpCircle, MessageCircle, Sparkles } from 'lucide-react';

const faqs = [
  {
    question: 'Apakah produk yang dijual asli/original?',
    answer: 'Ya, 100% original. Kami menyediakan akses ke akun premium resmi. Kami tidak menjual akun crack atau modifikasi yang membahayakan device Anda.',
  },
  {
    question: 'Berapa lama proses pengirimannya?',
    answer: 'Proses pengiriman kami otomatis dan instan. Segera setelah pembayaran via QRIS terverifikasi, data login atau link aktivasi akan dikirimkan ke nomor WhatsApp Anda dalam hitungan detik.',
  },
  {
    question: 'Apa perbedaan akun Shared dan Private?',
    answer: 'Akun Shared adalah satu akun yang digunakan bersama beberapa pengguna lain (biaya lebih murah), sedangkan akun Private adalah akun khusus untuk Anda sendiri (full control). Detail jenis akun tertera pada setiap deskripsi produk.',
  },
  {
    question: 'Bagaimana jika akun terkena suspend atau tidak bisa login?',
    answer: 'Jangan khawatir! Kami memberikan garansi 30 hari. Silakan hubungi Admin via WhatsApp dengan menyertakan Nomor Order Anda, dan kami akan memberikan akun pengganti atau melakukan perbaikan secepatnya.',
  },
  {
    question: 'Metode pembayaran apa saja yang tersedia?',
    answer: 'Saat ini kami mendukung pembayaran otomatis melalui QRIS. Anda bisa membayar menggunakan Dana, OVO, GoPay, ShopeePay, LinkAja, atau aplikasi m-Banking apapun yang memiliki fitur scan QRIS.',
  },
  {
    question: 'Bagaimana cara klaim garansi?',
    answer: 'Hubungi Admin kami melalui WhatsApp di 6281334700902. Sertakan bukti Order ID dan screenshot kendala yang dialami. Tim kami akan merespons secepat mungkin pada jam operasional.',
  },
  {
    question: 'Apakah saya bisa memperpanjang akun yang sudah ada?',
    answer: 'Untuk beberapa produk tertentu dimungkinkan perpanjangan (renew), namun untuk sebagian besar produk promo, Anda akan mendapatkan akun baru setiap kali melakukan pembelian ulang.',
  },
];

function FAQItem({ question, answer, index }: { question: string, answer: string, index: number }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1 }}
      className="mb-4"
    >
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={`w-full flex items-center justify-between p-6 bg-white rounded-3xl border-2 transition-all duration-300 text-left ${
          isOpen ? 'border-peach shadow-lg shadow-peach/5' : 'border-orange-50 hover:border-peach/30'
        }`}
      >
        <span className="text-lg font-bold text-gray-900 pr-8">{question}</span>
        <ChevronDown 
          className={`shrink-0 text-peach transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`} 
        />
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
            className="overflow-hidden"
          >
            <div className="p-6 pt-2 text-gray-600 leading-relaxed">
              {answer}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

export default function FAQPage() {
  return (
    <div className="bg-[#FAF7F2] min-h-screen py-16">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-peach/10 text-peach text-xs font-bold uppercase tracking-wider mb-4"
          >
            <HelpCircle className="w-4 h-4" />
            Pusat Bantuan
          </motion.div>
          <h1 className="text-4xl font-serif font-bold text-gray-900 mb-4">Mungkin Kamu <span className="text-peach">Bertanya-tanya?</span></h1>
          <p className="text-gray-600">Temukan jawaban cepat untuk pertanyaan umum seputar layanan kami.</p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <FAQItem key={index} {...faq} index={index} />
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-20 p-10 bg-white rounded-[3rem] border border-orange-100 text-center relative overflow-hidden"
        >
          <div className="absolute top-0 right-0 p-4 opacity-10">
            <Sparkles className="w-20 h-20 text-peach" />
          </div>
          
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Masih Butuh Bantuan?</h2>
          <p className="text-gray-600 mb-8 max-w-md mx-auto">
            Jika pertanyaan kamu belum terjawab di atas, tim Admin kami siap membantu secara langsung 24/7.
          </p>
          <a
            href="https://wa.me/6281334700902"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-8 py-4 bg-peach text-white font-bold rounded-2xl hover:bg-peach/90 transition-all shadow-lg shadow-peach/20 hover:-translate-y-1 active:scale-95"
          >
            <MessageCircle className="w-5 h-5" />
            Tanya Admin via WhatsApp
          </a>
        </motion.div>

        <div className="mt-12 text-center">
            <p className="text-sm text-gray-400 italic">
                Terakhir diperbarui: {new Date().toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' })}
            </p>
        </div>
      </div>
    </div>
  );
}
