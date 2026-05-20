export interface ProductVariant {
  id: string;
  name: string;
  price: number;
  details?: string;
}

export interface ProductVariantGroup {
  name: string;
  variants: ProductVariant[];
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  description: string;
  price: number;
  originalPrice?: number;
  image: string;
  images?: string[];
  category: string;
  rating: number;
  reviewsCount: number;
  features: string[];
  isBestSeller?: boolean;
  variantGroups?: ProductVariantGroup[];
}

export interface CartItem {
  id: string;
  name: string;
  price: number;
  quantity: number;
  image: string;
  slug: string;
}

export interface CustomerInfo {
  nama: string;
  email: string;
  whatsapp?: string;
  catatan?: string;
}

export interface OrderDetail {
  id: string;
  orderId: string;
  amount: number;
  status: 'UNPAID' | 'PAID' | 'EXPIRED' | 'FAILED';
  customerName: string;
  customerEmail: string;
  customerWhatsapp?: string;
  items: CartItem[];
  paymentUrl?: string;
  qrCodeUrl?: string;
  expiresAt: string;
  createdAt: string;
  paidAt?: string;
  downloadUrl?: string;
}
