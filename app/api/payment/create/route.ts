import { NextResponse } from 'next/server';
import { createKlikQrisTransaction, generateOrderId } from '@/lib/klikqris';
import { db } from '@/lib/db';
import { orders, orderItems as orderItemsTable } from '@/lib/schema';

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { customerInfo, items } = body;
    
    if (!customerInfo || !items || items.length === 0) {
      return NextResponse.json({ success: false, message: 'Data tidak lengkap' }, { status: 400 });
    }

    const orderId = generateOrderId();
    const subtotal = items.reduce((acc: number, item: any) => acc + (item.price * item.quantity), 0);
    const amount = subtotal;

    const transactionData = {
      orderId,
      amount,
      keterangan: `Pembelian ${items.length} item di Levate Labs`
    };
    
    let klikQrisResult;
    let qrCodeUrl = 'https://picsum.photos/seed/qris/300/300'; // fallback for dev
    let finalAmount = amount;
    
    if (process.env.KLIKQRIS_API_KEY && process.env.KLIKQRIS_API_KEY !== 'YOUR_KLIKQRIS_API_KEY') {
      klikQrisResult = await createKlikQrisTransaction(transactionData);
      
      if (!klikQrisResult.success) {
        throw new Error(klikQrisResult.message);
      }
      
      // Use the total_amount from response which might include unique codes
      if (klikQrisResult.data.total_amount) {
        finalAmount = parseFloat(klikQrisResult.data.total_amount);
      }
      
      // The documentation says data.qris_url contains the image link
      qrCodeUrl = klikQrisResult.data.qris_url || klikQrisResult.data.qris_image || qrCodeUrl;
    } else {
      console.warn("MOCKING KLIKQRIS RESPONSE: API Key not configured");
    }

    // Save order in SQLite DB
    const now = new Date();
    const expires = new Date(now.getTime() + 15 * 60000); // 15 mins
    
    await db.insert(orders).values({
      id: orderId,
      amount: finalAmount,
      status: 'UNPAID',
      customerName: customerInfo.nama,
      customerEmail: customerInfo.email,
      customerPhone: customerInfo.whatsapp,
      qrCodeUrl: qrCodeUrl,
      createdAt: now,
      expiresAt: expires,
    });

    for (const item of items) {
      await db.insert(orderItemsTable).values({
        id: `oi_${Date.now()}_${Math.floor(Math.random() * 1000)}`,
        orderId,
        productId: item.id,
        name: item.name,
        price: item.price,
        quantity: item.quantity,
        imageUrl: item.image,
      });
    }

    return NextResponse.json({
      success: true,
      orderId,
      amount: finalAmount,
      paymentUrl: qrCodeUrl,
      qrCodeUrl
    });

  } catch (error: any) {
    console.error('Payment API Error:', error);
    return NextResponse.json(
      { success: false, message: error.message || 'Server error' },
      { status: 500 }
    );
  }
}
