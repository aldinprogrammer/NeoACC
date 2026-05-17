'use client';

import { useEffect, useState, use } from 'react';
import Link from 'next/link';
import { ArrowLeft, ExternalLink, Download, CheckCircle2, Clock, Package } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { formatRupiah } from '@/lib/utils';
import Image from 'next/image';

export default function OrderDetailPage({ params }: { params: Promise<{ orderId: string }> }) {
  const { orderId } = use(params);
  const [order, setOrder] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  // Mock fetch order detail
  useEffect(() => {
    // We reuse the API used in payment to get the detail
    const fetchStatus = async () => {
      try {
        const res = await fetch(`/api/payment/status/${orderId}`);
        const data = await res.json();
        
        if (data.success) {
          // Mock additional fields normally retrieved from DB
          setOrder({
            id: orderId,
            status: data.status,
            amount: data.amount,
            items: data.items.length > 0 ? data.items : [
              // Fallback mock item if Tripay returns none in sandbox
               { name: 'Template Website Portfolio Minimalis', price: 149000, quantity: 1, imageUrl: 'https://picsum.photos/seed/port/800/600' }
            ],
            createdAt: new Date(Date.now() - 3600000).toISOString(),
            paidAt: data.status === 'PAID' ? new Date().toISOString() : null,
          });
        } else {
           // Fallback UI
        }
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchStatus();
  }, [orderId]);

  if (loading) {
    return (
      <div className="min-h-[50vh] flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-peach"></div>
      </div>
    );
  }

  if (!order) {
    return (
      <div className="min-h-[50vh] flex flex-col items-center justify-center px-4">
        <h2 className="text-xl font-bold bg-gray-900 mb-2">Pesanan Tidak Ditemukan</h2>
        <p className="text-gray-600 mb-6">Pastikan Kode Pesanan yang Anda masukkan benar.</p>
        <Link href="/pesanan">
          <Button variant="outline">Kembali ke Pencarian</Button>
        </Link>
      </div>
    );
  }

  const isPaid = order.status === 'PAID';

  return (
    <div className="bg-gray-50 min-h-screen pt-8 pb-16">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <Link href="/pesanan" className="inline-flex items-center text-sm font-medium text-gray-500 hover:text-gray-900 mb-6 transition-colors">
          <ArrowLeft className="mr-2 h-4 w-4" />
          Pencarian Pesanan
        </Link>

        {/* Header Order */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 md:p-8 mb-6">
          <div className="flex flex-col md:flex-row justify-between md:items-center gap-4 border-b border-gray-100 pb-6 mb-6">
            <div>
              <p className="text-sm text-gray-500 uppercase tracking-wider font-medium mb-1">Kode Pesanan</p>
              <h1 className="text-2xl font-mono font-bold text-gray-900">{order.id}</h1>
            </div>
            
            <Badge variant={isPaid ? 'success' : order.status === 'EXPIRED' ? 'danger' : 'warning'} className="self-start md:self-auto px-4 py-1.5 text-sm">
              {isPaid ? 'Pemesanan Berhasil' : order.status === 'EXPIRED' ? 'Kedaluwarsa' : 'Menunggu Pembayaran'}
            </Badge>
          </div>

          {/* Timeline Status */}
          <div className="relative mb-8">
            <div className="absolute top-0 bottom-0 left-[21px] w-[2px] bg-gray-100"></div>
            
            <ul className="space-y-6 relative">
               <li className="flex gap-4">
                  <div className="relative flex items-center justify-center h-11 w-11 rounded-full bg-green-100 text-green-600 ring-4 ring-white z-10 shrink-0">
                    <CheckCircle2 className="h-6 w-6" />
                  </div>
                  <div className="flex flex-col justify-center">
                    <p className="text-sm font-medium text-gray-900">Pesanan Dibuat</p>
                    <p className="text-xs text-gray-500">{new Date(order.createdAt).toLocaleString('id-ID')}</p>
                  </div>
               </li>

               <li className="flex gap-4">
                  <div className={`relative flex items-center justify-center h-11 w-11 rounded-full ring-4 ring-white z-10 shrink-0 ${isPaid ? 'bg-green-100 text-green-600' : order.status === 'EXPIRED' ? 'bg-red-100 text-red-600' : 'bg-gray-100 text-gray-400'}`}>
                    {isPaid ? <CheckCircle2 className="h-6 w-6" /> : order.status === 'EXPIRED' ? <Clock className="h-6 w-6" /> : <Clock className="h-6 w-6" />}
                  </div>
                  <div className="flex flex-col justify-center">
                    <p className={`text-sm font-medium ${isPaid ? 'text-gray-900' : 'text-gray-500'}`}>
                      {isPaid ? 'Pembayaran Diterima' : order.status === 'EXPIRED' ? 'Waktu Pembayaran Habis' : 'Menunggu Pembayaran'}
                    </p>
                    {order.paidAt && <p className="text-xs text-gray-500">{new Date(order.paidAt).toLocaleString('id-ID')}</p>}
                  </div>
               </li>

               <li className="flex gap-4">
                  <div className={`relative flex items-center justify-center h-11 w-11 rounded-full ring-4 ring-white z-10 shrink-0 ${isPaid ? 'bg-peach text-white shadow-md shadow-peach/20' : 'bg-gray-100 text-gray-400'}`}>
                    {isPaid ? <Download className="h-5 w-5" /> : <Package className="h-5 w-5" />}
                  </div>
                  <div className="flex flex-col justify-center">
                    <p className={`text-sm font-bold ${isPaid ? 'text-peach' : 'text-gray-500'}`}>
                      Produk Tersedia
                    </p>
                    {isPaid && <p className="text-xs text-gray-500">Silakan konfirmasi via WhatsApp</p>}
                  </div>
               </li>
            </ul>
          </div>
          
          {!isPaid && order.status !== 'EXPIRED' && (
            <div className="bg-yellow-50 border border-yellow-100 rounded-xl p-4 flex items-start gap-4">
               <Clock className="text-yellow-600 h-5 w-5 shrink-0 mt-0.5" />
               <div>
                  <p className="text-sm text-yellow-800 mb-2">Pesanan Anda sedang menunggu pembayaran. Selesaikan pembayaran sekarang juga menggunakan QRIS.</p>
                  <Link href={`/pembayaran/${order.id}`}>
                    <Button variant="primary" size="sm">Lanjutkan Pembayaran</Button>
                  </Link>
               </div>
            </div>
          )}

          {isPaid && (
            <div className="bg-green-50 rounded-xl p-6 border border-green-100 text-center">
               <h3 className="text-lg font-bold text-green-800 mb-2">Terima kasih atas pesanan Anda!</h3>
               <p className="text-green-700 text-sm mb-6">Pembayaran Anda telah kami terima. Silakan klik tombol di bawah ini untuk konfirmasi dan mendapatkan akses produk melalui WhatsApp kami.</p>
               <a 
                 href={`https://wa.me/6281334700902?text=${encodeURIComponent(`Halo saya sudah melakukan pembayaran dengan order id ${order.id}`)}`} 
                 className="inline-flex items-center justify-center px-6 py-3 rounded-xl bg-green-600 text-white font-medium hover:bg-green-700 transition-colors shadow-lg shadow-green-600/20"
               >
                 Konfirmasi di WhatsApp
               </a>
            </div>
          )}
        </div>

        {/* Daftar Produk */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
           <div className="px-6 py-4 border-b border-gray-100 bg-gray-50">
             <h3 className="font-semibold text-gray-900">Rincian Pembelian</h3>
           </div>
           
           <ul role="list" className="divide-y divide-gray-100 px-6">
             {order.items.map((item: any, index: number) => (
                <li key={index} className="py-6 flex items-start">
                   {item.imageUrl && (
                     <div className="h-16 w-16 bg-gray-100 rounded-lg overflow-hidden border border-gray-200 shrink-0 relative mr-4">
                       <Image src={item.imageUrl} alt={item.name} fill className="object-cover" />
                     </div>
                   )}
                   <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-gray-900 mb-1">{item.name}</p>
                      <p className="text-sm text-gray-500 mb-2">Qty: {item.quantity}</p>
                      {isPaid && item.sku !== 'FEE-1' && (
                        <a 
                          href={`https://wa.me/6281334700902?text=${encodeURIComponent(`Halo saya mau ambil produk ${item.name} dengan order id ${order.id}`)}`} 
                          className="inline-flex items-center text-xs font-medium text-peach hover:text-peach-hover"
                        >
                           Ambil di WhatsApp <ExternalLink className="ml-1 h-3 w-3" />
                        </a>
                      )}
                   </div>
                   <div className="ml-4 shrink-0 text-right">
                      <p className="text-sm font-medium text-gray-900">{formatRupiah(item.price * item.quantity)}</p>
                   </div>
                </li>
             ))}
           </ul>
           
           <div className="px-6 py-4 border-t border-gray-100 bg-gray-50 flex justify-between items-center">
             <p className="text-sm font-medium text-gray-500">Total Pembayaran</p>
             <p className="text-lg font-bold text-gray-900">{formatRupiah(order.amount)}</p>
           </div>
        </div>

      </div>
    </div>
  );
}
