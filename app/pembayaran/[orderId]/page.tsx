'use client';

import { useEffect, useState, use } from 'react';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/Button';
import { formatRupiah } from '@/lib/utils';
import { Clock, Info, CheckCircle2, AlertCircle } from 'lucide-react';
import { useCartStore } from '@/store/cartStore';

function PaymentCountdown({ expiresAt }: { expiresAt: number }) {
  const [timeLeft, setTimeLeft] = useState(() => {
    const expiredTimeMs = expiresAt * 1000;
    return Math.max(0, expiredTimeMs - Date.now());
  });

  useEffect(() => {
    const timer = setInterval(() => {
      const expiredTimeMs = expiresAt * 1000;
      const newTimeLeft = Math.max(0, expiredTimeMs - Date.now());
      setTimeLeft(newTimeLeft);
      
      if (newTimeLeft <= 0) {
        clearInterval(timer);
      }
    }, 1000);

    return () => clearInterval(timer);
  }, [expiresAt]);

  const minutes = Math.floor(timeLeft / 1000 / 60);
  const seconds = Math.floor((timeLeft / 1000) % 60);
  
  const isExpired = timeLeft <= 0;

  if (isExpired) {
    return <span className="text-red-500 font-bold">Kedaluwarsa</span>;
  }

  return (
    <span className="font-mono font-bold tracking-wider text-xl text-red-600">
      {minutes.toString().padStart(2, '0')}:{seconds.toString().padStart(2, '0')}
    </span>
  );
}

export default function PaymentPage({ params }: { params: Promise<{ orderId: string }> }) {
  const { orderId } = use(params);
  const router = useRouter();
  const clearCart = useCartStore(state => state.clearCart);

  const [paymentData, setPaymentData] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Initial fetch && Polling setup
  useEffect(() => {
    const fetchStatus = async () => {
      try {
        const res = await fetch(`/api/payment/status/${orderId}`);
        const data = await res.json();
        
        if (data.success) {
          setPaymentData(data);
          
          if (data.status === 'PAID') {
            clearCart();
            // Redirect to WhatsApp shortly
            const waMessage = encodeURIComponent(`Halo saya sudah melakukan pembayaran dengan order id ${orderId}`);
            setTimeout(() => {
               window.location.href = `https://wa.me/6281334700902?text=${waMessage}`;
            }, 3000);
          }
        } else {
          setError(data.message || 'Failed to get payment info');
        }
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchStatus();

    // Poll every 5 seconds if not PAID and not EXPIRED
    const intervalId = setInterval(() => {
      // Accessing status from previous state inside interval to avoid stale closure
      setPaymentData((currentData: any) => {
        if (currentData && currentData.status !== 'PAID' && currentData.status !== 'EXPIRED') {
          fetchStatus();
        }
        return currentData;
      });
    }, 5000);

    return () => clearInterval(intervalId);
  }, [orderId, router, clearCart]);

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-peach"></div>
      </div>
    );
  }

  if (error || !paymentData) {
    return (
      <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center p-4">
        <AlertCircle className="h-16 w-16 text-red-500 mb-4" />
        <h2 className="text-xl font-bold bg-gray-900 mb-2">Terjadi Kesalahan</h2>
        <p className="text-gray-600 mb-6">{error || 'Pesanan tidak ditemukan'}</p>
        <Button onClick={() => router.push('/')}>Kembali ke Beranda</Button>
      </div>
    );
  }

  const isPaid = paymentData.status === 'PAID';
  const isExpired = paymentData.status === 'EXPIRED';

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6">
      <div className="max-w-md mx-auto">
        <div className="bg-white rounded-3xl shadow-xl overflow-hidden border border-gray-100">
          
          {/* Header */}
          <div className={`p-6 text-center ${isPaid ? 'bg-green-500' : isExpired ? 'bg-red-500' : 'bg-peach'} text-white relative`}>
            {/* Status Icon & Title */}
            <div className="flex flex-col items-center relative z-10">
              {isPaid ? (
                <>
                  <CheckCircle2 className="h-12 w-12 mb-2" />
                  <h1 className="text-xl font-bold">Pembayaran Berhasil!</h1>
                  <p className="text-white/80 text-sm mt-1">Mengalihkan halaman...</p>
                </>
              ) : isExpired ? (
                <>
                  <AlertCircle className="h-12 w-12 mb-2" />
                  <h1 className="text-xl font-bold">Pembayaran Kedaluwarsa</h1>
                </>
              ) : (
                <>
                  <div className="inline-flex items-center justify-center px-4 py-1.5 rounded-full bg-white/20 backdrop-blur-sm text-sm font-medium mb-4">
                    <Clock className="w-4 h-4 mr-2" />
                    <PaymentCountdown expiresAt={paymentData.expiresAt} />
                  </div>
                  <h1 className="text-xl font-bold">Menunggu Pembayaran</h1>
                </>
              )}
            </div>
            {/* Decoration */}
            <svg className="absolute -bottom-1 w-full h-12 text-white left-0 right-0 z-0" preserveAspectRatio="none" viewBox="0 0 1440 320">
              <path fill="currentColor" d="M0,288L48,272C96,256,192,224,288,197.3C384,171,480,149,576,165.3C672,181,768,235,864,250.7C960,267,1056,245,1152,250.7C1248,256,1344,288,1392,304L1440,320L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z"></path>
            </svg>
          </div>

          {/* Body */}
          <div className="p-6 md:p-8">
            <div className="text-center mb-6">
              <p className="text-sm font-medium text-gray-500 uppercase tracking-wider mb-1">SCAN QRIS</p>
              <h2 className="text-sm text-gray-500 mb-4">Order: <span className="font-mono text-gray-900 border-b border-dashed border-gray-400">{orderId}</span></h2>
            </div>

            {!isPaid && !isExpired && (
              <div className="bg-gray-50 rounded-2xl p-4 mb-6 relative">
                <div className="aspect-square w-full max-w-[250px] mx-auto bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden relative">
                   <Image 
                     src={paymentData.qrCodeUrl || '/placeholder-qr.png'} 
                     alt="QRIS Code" 
                     fill 
                     className="object-contain p-2" 
                   />
                </div>
              </div>
            )}

            <div className="border-t border-b border-gray-100 py-4 mb-6">
              <div className="flex justify-between items-end mb-1">
                <p className="text-gray-600">Total Pembayaran</p>
                <p className="text-2xl font-bold text-gray-900">{formatRupiah(paymentData.amount)}</p>
              </div>
              <p className="text-xs text-gray-500 text-right">Termasuk fee QRIS</p>
            </div>

            <div className="bg-blue-50 text-blue-800 text-sm p-4 rounded-xl flex items-start mb-6">
              <Info className="h-5 w-5 mr-3 shrink-0 mt-0.5 text-blue-500" />
              <div>
                <p className="font-semibold mb-1">Auto-check aktif</p>
                <p>Halaman akan memuat ulang otomatis jika pembayaran berhasil. Buka aplikasi M-Banking atau E-Wallet Anda untuk scan QR Code di atas.</p>
              </div>
            </div>

            <div className="space-y-3">
              {isExpired ? (
                 <Button className="w-full" size="lg" onClick={() => router.push('/checkout')}>
                   Buat Pesanan Baru
                 </Button>
              ) : (
                <Button 
                  className="w-full" 
                  size="lg" 
                  onClick={() => {
                    if (isPaid) {
                      const waMessage = encodeURIComponent(`Halo saya sudah melakukan pembayaran dengan order id ${orderId}`);
                      window.location.href = `https://wa.me/6281334700902?text=${waMessage}`;
                    } else {
                      router.push(`/pesanan/${orderId}`);
                    }
                  }}
                  variant={isPaid ? "primary" : "secondary"}
                >
                  {isPaid ? "Konfirmasi via WhatsApp" : "Saya Sudah Bayar"}
                </Button>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
