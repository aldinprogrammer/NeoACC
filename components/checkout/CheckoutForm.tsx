'use client';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Button } from '@/components/ui/Button';
import { useCartStore } from '@/store/cartStore';
import { useState } from 'react';
import axios from 'axios';
import { useRouter } from 'next/navigation';

const checkoutSchema = z.object({
  nama: z.string().min(3, { message: 'Nama minimal 3 karakter' }),
  email: z.string().email({ message: 'Email tidak valid' }),
  whatsapp: z.string().optional(),
  catatan: z.string().optional(),
});

type CheckoutValues = z.infer<typeof checkoutSchema>;

export function CheckoutForm() {
  const items = useCartStore((state) => state.items);
  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMSG, setErrorMSG] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<CheckoutValues>({
    resolver: zodResolver(checkoutSchema),
  });

  const onSubmit = async (data: CheckoutValues) => {
    if (items.length === 0) return;
    
    setIsSubmitting(true);
    setErrorMSG(null);
    
    try {
      // Create order via API
      const response = await axios.post('/api/payment/create', {
        customerInfo: data,
        items: items,
      });
      
      const { orderId } = response.data;
      
      if (orderId) {
        // Redirect to payment page
        router.push(`/pembayaran/${orderId}`);
      } else {
        setErrorMSG("Terjadi kesalahan sistem, silakan coba lagi nanti.");
      }
    } catch (error: any) {
      console.error("Checkout error:", error);
      setErrorMSG(error.response?.data?.message || "Gagal memproses pesanan. Silakan coba lagi.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="bg-white">
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Informasi Pembeli</h2>
        <p className="text-gray-500">File produk digital akan dikirimkan ke email ini.</p>
      </div>

      {errorMSG && (
        <div className="p-4 mb-6 text-sm text-red-800 rounded-lg bg-red-50 border border-red-200">
          {errorMSG}
        </div>
      )}

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        <div>
          <label htmlFor="email" className="block text-sm font-medium text-gray-700">
            Alamat Email <span className="text-red-500">*</span>
          </label>
          <div className="mt-2">
            <input
              type="email"
              id="email"
              {...register('email')}
              className={`block w-full rounded-md border-0 py-3 px-4 text-gray-900 shadow-sm ring-1 ring-inset ${errors.email ? 'ring-red-300 focus:ring-red-500' : 'ring-gray-300 focus:ring-peach'} focus:ring-2 focus:ring-inset sm:text-sm sm:leading-6 outline-none transition-all`}
              placeholder="nama@email.com"
            />
          </div>
          {errors.email && (
            <p className="mt-2 text-sm text-red-600">{errors.email.message}</p>
          )}
        </div>

        <div>
          <label htmlFor="nama" className="block text-sm font-medium text-gray-700">
            Nama Lengkap <span className="text-red-500">*</span>
          </label>
          <div className="mt-2">
            <input
              type="text"
              id="nama"
              {...register('nama')}
              className={`block w-full rounded-md border-0 py-3 px-4 text-gray-900 shadow-sm ring-1 ring-inset ${errors.nama ? 'ring-red-300 focus:ring-red-500' : 'ring-gray-300 focus:ring-peach'} focus:ring-2 focus:ring-inset sm:text-sm sm:leading-6 outline-none transition-all`}
              placeholder="Nama Anda"
            />
          </div>
          {errors.nama && (
            <p className="mt-2 text-sm text-red-600">{errors.nama.message}</p>
          )}
        </div>

        <div>
          <label htmlFor="whatsapp" className="block text-sm font-medium text-gray-700">
            Nomor WhatsApp <span className="text-gray-400 font-normal">(Opsional)</span>
          </label>
          <div className="mt-2">
            <input
              type="text"
              id="whatsapp"
              {...register('whatsapp')}
              className="block w-full rounded-md border-0 py-3 px-4 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 focus:ring-2 focus:ring-inset focus:ring-peach sm:text-sm sm:leading-6 outline-none transition-all"
              placeholder="081234567890"
            />
          </div>
          <p className="mt-2 text-xs text-gray-500">Kami dapat mengirimkan notifikasi pesanan ke nomor ini jika terjadi kendala email.</p>
        </div>

        <div className="pt-6">
          <div className="rounded-xl border border-blue-100 bg-blue-50 p-4 mb-6">
            <div className="flex">
              <div className="flex-shrink-0">
                <svg className="h-5 w-5 text-blue-400" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a.75.75 0 000 1.5h.253a.25.25 0 01.244.304l-.459 2.066A1.75 1.75 0 0010.747 15H11a.5.5 0 000-1h-.253a.25.25 0 01-.244-.304l.459-2.066A1.75 1.75 0 009.253 9H9z" clipRule="evenodd" />
                </svg>
              </div>
              <div className="ml-3 flex-1 md:flex md:justify-between">
                <p className="text-sm text-blue-700">Metode pembayaran terbatas pada QRIS untuk mempercepat proses transaksi.</p>
              </div>
            </div>
          </div>

          <Button 
            type="submit" 
            variant="primary" 
            size="lg" 
            className="w-full text-lg rounded-xl shadow-lg shadow-peach/20"
            isLoading={isSubmitting}
            disabled={items.length === 0}
          >
            Lanjut Pembayaran
          </Button>
        </div>
      </form>
    </div>
  );
}
