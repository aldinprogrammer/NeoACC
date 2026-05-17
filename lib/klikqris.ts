import axios from 'axios';

const KLIKQRIS_BASE_URL = 'https://klikqris.com/api';
const API_KEY = process.env.KLIKQRIS_API_KEY;
const MERCHANT_ID = process.env.KLIKQRIS_MERCHANT_ID;

export function generateOrderId(): string {
  // Keeping format consistent for database tracking
  return `LMN-KQ-${Date.now()}-${Math.floor(Math.random() * 10000)}`;
}

export async function createKlikQrisTransaction(data: {
  orderId: string;
  amount: number;
  keterangan?: string;
}) {
  try {
    const headers = {
      'Content-Type': 'application/json',
      'x-api-key': API_KEY || '',
      'id_merchant': MERCHANT_ID || ''
    };

    const response = await axios.post(`${KLIKQRIS_BASE_URL}/qris/create`, {
      order_id: data.orderId,
      id_merchant: MERCHANT_ID,
      amount: Math.round(data.amount), // Ensure integer
      keterangan: data.keterangan || 'Pembayaran Produk Digital'
    }, { headers });

    if (response.data.status === true) {
      return {
        success: true,
        data: response.data.data
      };
    } else {
      return {
        success: false,
        message: response.data.message || 'Failed to create KlikQRIS transaction'
      };
    }
  } catch (error: any) {
    console.error('KlikQRIS Create Transaction Error:', error.response?.data || error.message);
    return {
      success: false,
      message: error.response?.data?.message || 'Failed to connect to KlikQRIS'
    };
  }
}

export async function getKlikQrisStatus(orderId: string) {
  try {
    const headers = {
        'x-api-key': API_KEY || '',
        'id_merchant': MERCHANT_ID || ''
    };

    const response = await axios.get(`${KLIKQRIS_BASE_URL}/qris/status/${orderId}`, { headers });

    if (response.data.status === true) {
      return {
        success: true,
        data: response.data.data
      };
    } else {
      return {
        success: false,
        message: response.data.message || 'Transaction not found'
      };
    }
  } catch (error: any) {
    console.error('KlikQRIS Status Check Error:', error.response?.data || error.message);
    return {
      success: false,
      message: error.response?.data?.message || 'Failed to check status'
    };
  }
}
