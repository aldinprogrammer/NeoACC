import Link from 'next/link';
import { 
  Palette, 
  Music, 
  GraduationCap, 
  Cpu, 
  Truck, 
  HelpCircle, 
  MessageCircle, 
  ClipboardCheck,
  ShieldAlert,
  FileText,
  ShieldCheck,
  Zap,
  RotateCcw,
  Film
} from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-[#1a1a1a] text-white pt-16 pb-24 md:pb-12 border-t border-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          <div className="col-span-1">
            <Link href="/" className="font-serif text-2xl font-bold tracking-tight text-peach mb-6 block">
              NeoAcc.
            </Link>
            <p className="text-gray-400 text-sm leading-relaxed mb-6">
              Penyedia akun premium terlengkap dan terpercaya. Akses tanpa batas untuk kebutuhan kreativitas, musik, dan produktivitas Anda.
            </p>
          </div>
          
          <div>
            <h3 className="font-bold text-lg mb-6 text-white uppercase tracking-wider text-xs">Kategori</h3>
            <ul className="space-y-4 text-sm text-gray-400">
              <li>
                <Link href="/produk?kat=editing" className="hover:text-peach transition-colors flex items-center gap-2">
                  <Palette className="w-4 h-4" /> Editing
                </Link>
              </li>
              <li>
                <Link href="/produk?kat=musik" className="hover:text-peach transition-colors flex items-center gap-2">
                  <Music className="w-4 h-4" /> Musik Premium
                </Link>
              </li>
              <li>
                <Link href="/produk?kat=edukasi" className="hover:text-peach transition-colors flex items-center gap-2">
                  <GraduationCap className="w-4 h-4" /> Edukasi Pro
                </Link>
              </li>
              <li>
                <Link href="/produk?kat=ai-tools" className="hover:text-peach transition-colors flex items-center gap-2">
                  <Cpu className="w-4 h-4" /> AI Tools
                </Link>
              </li>
              <li>
                <Link href="/produk?kat=film" className="hover:text-peach transition-colors flex items-center gap-2">
                  <Film className="w-4 h-4" /> Film Premium
                </Link>
              </li>
            </ul>
          </div>
          
          <div>
            <h3 className="font-bold text-lg mb-6 text-white uppercase tracking-wider text-xs">Bantuan</h3>
            <ul className="space-y-4 text-sm text-gray-400">
              <li>
                <Link href="/pesanan" className="hover:text-peach transition-colors flex items-center gap-2">
                  <Truck className="w-4 h-4" /> Lacak Pesanan
                </Link>
              </li>
              <li>
                <Link href="/#cara-order" className="hover:text-peach transition-colors flex items-center gap-2">
                  <ClipboardCheck className="w-4 h-4" /> Cara Pemesanan
                </Link>
              </li>
              <li>
                <Link href="/faq" className="hover:text-peach transition-colors flex items-center gap-2">
                  <HelpCircle className="w-4 h-4" /> FAQ
                </Link>
              </li>
              <li>
                <a 
                  href="https://wa.me/6281334700902" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="hover:text-peach transition-colors flex items-center gap-2"
                >
                  <MessageCircle className="w-4 h-4" /> Hubungi Kami
                </a>
              </li>
            </ul>
          </div>
          
          <div>
            <h3 className="font-bold text-lg mb-6 text-white uppercase tracking-wider text-xs">Keamanan</h3>
            <ul className="space-y-4 text-sm text-gray-400">
              <li className="flex items-start gap-2">
                <ShieldCheck className="w-5 h-5 text-green-500 shrink-0" />
                <span>Transaksi Aman via QRIS</span>
              </li>
              <li className="flex items-start gap-2">
                <ShieldAlert className="w-5 h-5 text-blue-500 shrink-0" />
                <span>Anti Hackback Systems</span>
              </li>
              <li className="flex items-start gap-2">
                <RotateCcw className="w-5 h-5 text-peach shrink-0" />
                <span>Garansi Akun 30 Hari</span>
              </li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-gray-800 mt-16 pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-gray-500">
          <p>© {new Date().getFullYear()} NeoAcc Digital. Semua Hak Cipta Dilindungi.</p>
          <div className="flex space-x-6 mt-6 md:mt-0">
            <Link href="/syarat" className="hover:text-white transition-colors flex items-center gap-1.5">
              <FileText className="w-3.5 h-3.5" /> Syarat & Ketentuan
            </Link>
            <Link href="/privasi" className="hover:text-white transition-colors flex items-center gap-1.5">
              <ShieldCheck className="w-3.5 h-3.5" /> Kebijakan Privasi
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
