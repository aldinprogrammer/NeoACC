import { NextResponse } from 'next/server';
import { db } from '@/lib/db';
import { orders } from '@/lib/schema';
import { eq } from 'drizzle-orm';

export async function POST(req: Request) {
  try {
    const payload = await req.json();
    console.log('KlikQRIS Callback received:', payload);

    const { order_id, status, payment_date } = payload;

    if (!order_id) {
      return NextResponse.json({ message: 'Invalid payload' }, { status: 400 });
    }

    // 1. Cari order di database
    const dbOrder = await db.query.orders.findFirst({
      where: eq(orders.id, order_id),
    });

    if (!dbOrder) {
      console.error(`Order ${order_id} not found in database`);
      return NextResponse.json({ message: 'Order not found' }, { status: 404 });
    }

    // 2. Jika status sudah PAID, abaikan (mencegah double process)
    if (dbOrder.status === 'PAID') {
      return NextResponse.json({ message: 'Order already processed' }, { status: 200 });
    }

    // 3. Update status jika PAID
    if (status === 'PAID' || status === 'SUCCESS') {
      await db.update(orders)
        .set({ 
          status: 'PAID', 
          paidAt: payment_date ? new Date(payment_date) : new Date() 
        })
        .where(eq(orders.id, order_id));
      
      console.log(`Order ${order_id} marked as PAID via callback`);
    } else if (status === 'EXPIRED') {
      await db.update(orders)
        .set({ status: 'EXPIRED' })
        .where(eq(orders.id, order_id));
      
      console.log(`Order ${order_id} marked as EXPIRED via callback`);
    }

    // Selalu balas dengan 200 OK ke KlikQRIS
    return NextResponse.json({ status: 'OK' }, { status: 200 });
  } catch (error: any) {
    console.error('Callback Error:', error.message);
    return NextResponse.json({ message: 'Internal Server Error' }, { status: 500 });
  }
}
