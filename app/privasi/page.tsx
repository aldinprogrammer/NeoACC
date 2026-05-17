import { Metadata } from 'next';
import { ShieldCheck, Eye, Lock, Database, Bell, Settings } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Kebijakan Privasi | NeoAcc',
  description: 'Kebijakan privasi dan perlindungan data pengguna di NeoAcc Digital.',
};

export default function PrivacyPage() {
  const sections = [
    {
      title: 'Informasi yang Kami Kumpulkan',
      icon: Database,
      content: [
        'Kami mengumpulkan informasi terbatas yang Anda berikan saat melakukan pemesanan, seperti Nama dan Nomor WhatsApp.',
        'Data ini digunakan semata-mata untuk proses pengiriman produk dan layanan purna jual (customer support).',
      ]
    },
    {
      title: 'Keamanan Data',
      icon: Lock,
      content: [
        'Kami berkomitmen untuk menjaga keamanan data pribadi Anda. Kami menggunakan enkripsi dan prosedur keamanan standar industri untuk mencegah akses yang tidak sah.',
        'Kami tidak pernah menyimpan data pembayaran Anda (seperti detail kartu kredit atau informasi bank) karena semua transaksi dilakukan melalui sistem gateway QRIS yang aman.',
      ]
    },
    {
      title: 'Penggunaan Informasi',
      icon: Eye,
      content: [
        'Mengirimkan detail login produk yang Anda beli.',
        'Memberikan notifikasi status pesanan dan konfirmasi pembayaran.',
        'Memberikan dukungan teknis dan bantuan jika Anda mengalami masalah dengan akun.',
      ]
    },
    {
      title: 'Pemberitahuan & Update',
      icon: Bell,
      content: [
        'Kami mungkin mengirimkan informasi mengenai update produk atau promo menarik melalui WhatsApp, namun Anda selalu memiliki hak untuk berhenti berlangganan (opt-out).',
      ]
    },
    {
      title: 'Pihak Ketiga',
      icon: ShieldCheck,
      content: [
        'NeoAcc tidak akan menjual, menyewakan, atau memberikan data pribadi Anda kepada pihak ketiga manapun untuk tujuan pemasaran tanpa izin eksplisit dari Anda.',
      ]
    },
    {
      title: 'Kontrol Anda',
      icon: Settings,
      content: [
        'Anda dapat meminta kami untuk menghapus atau memperbarui informasi kontak Anda di database kami kapan saja dengan menghubungi Customer Service.',
      ]
    }
  ];

  return (
    <div className="bg-[#FAF7F2] min-h-screen py-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-4xl font-serif font-bold text-gray-900 mb-4">Kebijakan Privasi</h1>
          <p className="text-gray-600">Bagaimana kami melindungi dan mengelola data pribadi Anda.</p>
          <div className="mt-6 w-24 h-1 bg-peach mx-auto rounded-full"></div>
        </div>

        <div className="space-y-8">
          {sections.map((section, index) => (
            <div key={index} className="bg-white p-8 rounded-[2.5rem] shadow-sm border border-orange-100">
              <div className="flex items-center gap-4 mb-6">
                <div className="p-3 bg-blue-50 rounded-2xl text-blue-600">
                  <section.icon className="w-6 h-6" />
                </div>
                <h2 className="text-2xl font-bold text-gray-900">{section.title}</h2>
              </div>
              <ul className="space-y-4">
                {section.content.map((item, i) => (
                  <li key={i} className="flex items-start gap-3 text-gray-600 leading-relaxed">
                    <span className="mt-2 w-1.5 h-1.5 bg-blue-400 rounded-full shrink-0"></span>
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
