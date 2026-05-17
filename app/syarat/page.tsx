import { Metadata } from 'next';
import { ShieldCheck, Scale, AlertTriangle, RefreshCcw, Truck, MessageCircle } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Syarat & Ketentuan | NeoAcc',
  description: 'Syarat dan ketentuan penggunaan layanan di NeoAcc Digital.',
};

export default function TermsPage() {
  const sections = [
    {
      title: 'Ketentuan Umum',
      icon: Scale,
      content: [
        'Dengan melakukan pembelian di NeoAcc, Anda dianggap telah membaca, memahami, dan menyetujui seluruh syarat dan ketentuan yang berlaku.',
        'NeoAcc berhak mengubah syarat dan ketentuan sewaktu-waktu tanpa pemberitahuan sebelumnya.',
        'Semua harga yang tertera sewaktu-waktu dapat berubah sesuai dengan kebijakan penyedia layanan pusat.',
      ]
    },
    {
      title: 'Penggunaan Produk',
      icon: ShieldCheck,
      content: [
        'Produk yang dibeli hanya untuk penggunaan pribadi (kecuali paket tim/sharing yang telah ditentukan).',
        'Untuk paket sharing, dilarang mengubah email, password, atau detail profil akun tanpa izin admin.',
        'Pengguna dilarang menyalahgunakan akun untuk tindakan ilegal atau melanggar kebijakan penyedia layanan (misalnya: spamming, konten terlarang).',
      ]
    },
    {
      title: 'Sistem Pengiriman',
      icon: Truck,
      content: [
        'Data login atau link aktivasi akan dikirimkan secara otomatis melalui WhatsApp segera setelah pembayaran terverifikasi.',
        'Pastikan nomor WhatsApp yang dimasukkan saat checkout adalah benar dan aktif.',
        'Jika dalam 15 menit produk belum diterima, harap hubungi Customer Service kami.',
      ]
    },
    {
      title: 'Kebijakan Garansi',
      icon: RefreshCcw,
      content: [
        'Kami memberikan garansi akun selama 30 hari kalender sejak tanggal pembelian.',
        'Garansi hanya berlaku jika akun mengalami kendala teknis (mati/suspend) yang bukan disebabkan oleh kelalaian pengguna.',
        'Klaim garansi dilakukan dengan menghubungi Admin via WhatsApp dengan menyertakan Order ID.',
        'Garansi berupa penggantian akun baru atau perbaikan akun yang terkendala.',
      ]
    },
    {
      title: 'Pembatalan & Pengembalian',
      icon: AlertTriangle,
      content: [
        'Pesanan yang sudah diproses dan data akun telah dikirimkan tidak dapat dibatalkan atau direfund (pengembalian uang).',
        'Refund hanya diberikan jika produk yang dibeli benar-benar tidak tersedia (stok kosong) atau tidak dapat diperbaiki dalam waktu 2x24 jam.',
      ]
    },
    {
      title: 'Hubungi Kami',
      icon: MessageCircle,
      content: [
        'Jika ada pertanyaan lebih lanjut mengenai syarat dan ketentuan ini, silakan hubungi tim dukungan kami melalui WhatsApp di 6281334700902.',
      ]
    }
  ];

  return (
    <div className="bg-[#FAF7F2] min-h-screen py-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-4xl font-serif font-bold text-gray-900 mb-4">Syarat & Ketentuan</h1>
          <p className="text-gray-600">Harap baca dengan seksama aturan penggunaan layanan kami.</p>
          <div className="mt-6 w-24 h-1 bg-peach mx-auto rounded-full"></div>
        </div>

        <div className="space-y-8">
          {sections.map((section, index) => (
            <div key={index} className="bg-white p-8 rounded-[2.5rem] shadow-sm border border-orange-100">
              <div className="flex items-center gap-4 mb-6">
                <div className="p-3 bg-peach/10 rounded-2xl text-peach">
                  <section.icon className="w-6 h-6" />
                </div>
                <h2 className="text-2xl font-bold text-gray-900">{section.title}</h2>
              </div>
              <ul className="space-y-4">
                {section.content.map((item, i) => (
                  <li key={i} className="flex items-start gap-3 text-gray-600 leading-relaxed">
                    <span className="mt-2 w-1.5 h-1.5 bg-peach rounded-full shrink-0"></span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-16 text-center text-gray-500 text-sm">
          Terakhir diperbarui: {new Date().toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' })}
        </div>
      </div>
    </div>
  );
}
