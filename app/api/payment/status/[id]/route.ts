import { NextResponse } from 'next/server';
import { getKlikQrisStatus } from '@/lib/klikqris';
import { db } from '@/lib/db';
import { orders, orderItems } from '@/lib/schema';
import { eq } from 'drizzle-orm';

export async function GET(req: Request, { params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = await params;
  const orderId = resolvedParams.id;
  
  if (!orderId) {
    return NextResponse.json({ success: false, message: 'Missing order ID' }, { status: 400 });
  }

  try {
    // 1. Fetch from DB
    const dbOrder = await db.query.orders.findFirst({
      where: eq(orders.id, orderId),
    });
    
    // Fallback if not found
    if (!dbOrder) {
      return NextResponse.json({ success: false, message: 'Pesanan tidak ditemukan' }, { status: 404 });
    }

    const dbItems = await db.query.orderItems.findMany({
      where: eq(orderItems.orderId, orderId),
    });

    // 2. Fetch from KlikQRIS if configured & not PAID from our DB
    if (process.env.KLIKQRIS_API_KEY && process.env.KLIKQRIS_API_KEY !== 'YOUR_KLIKQRIS_API_KEY' && dbOrder.status !== 'PAID') {
       const result = await getKlikQrisStatus(orderId);
       
       if (result.success) {
         let internalStatus = dbOrder.status;
         // KlikQRIS status: SUCCESS, PENDING, EXPIRED
         if (result.data.status === 'SUCCESS' || result.data.status === 'PAID') {
           internalStatus = 'PAID';
         } else if (result.data.status === 'EXPIRED') {
           internalStatus = 'EXPIRED';
         }

         // Update DB if changed
         if (internalStatus !== dbOrder.status) {
           await db.update(orders)
             .set({ 
               status: internalStatus, 
               paidAt: internalStatus === 'PAID' ? (result.data.paid_at ? new Date(result.data.paid_at) : new Date()) : null 
             })
             .where(eq(orders.id, orderId));
           
           dbOrder.status = internalStatus;
         }
       }
    } else if (dbOrder.status !== 'PAID') {
      // Mock flow: auto-expire or manual mock update could go here.
    }

    return NextResponse.json({
      success: true,
      status: dbOrder.status, 
      amount: dbOrder.amount,
      qrCodeUrl: dbOrder.qrCodeUrl || '',
      expiresAt: Math.floor(new Date(dbOrder.expiresAt).getTime() / 1000),
      items: dbItems
    });
    
  } catch (error) {
    console.error('Status API Error:', error);
    return NextResponse.json({ success: false, message: 'Server error' }, { status: 500 });
  }
}
