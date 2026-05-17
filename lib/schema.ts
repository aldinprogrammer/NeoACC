import { mysqlTable, varchar, decimal, int, datetime, double } from 'drizzle-orm/mysql-core';

export const orders = mysqlTable('orders', {
  id: varchar('id', { length: 255 }).primaryKey(),
  amount: double('amount').notNull(),
  status: varchar('status', { length: 50 }).notNull().default('UNPAID'),
  customerName: varchar('customer_name', { length: 255 }).notNull(),
  customerEmail: varchar('customer_email', { length: 255 }).notNull(),
  customerPhone: varchar('customer_phone', { length: 50 }),
  qrCodeUrl: varchar('qr_code_url', { length: 2048 }),
  createdAt: datetime('created_at', { mode: 'date' }).notNull(),
  expiresAt: datetime('expires_at', { mode: 'date' }).notNull(),
  paidAt: datetime('paid_at', { mode: 'date' }),
});

export const orderItems = mysqlTable('order_items', {
  id: varchar('id', { length: 255 }).primaryKey(),
  orderId: varchar('order_id', { length: 255 }).notNull().references(() => orders.id),
  productId: varchar('product_id', { length: 255 }).notNull(),
  name: varchar('name', { length: 255 }).notNull(),
  price: double('price').notNull(),
  quantity: int('quantity').notNull(),
  imageUrl: varchar('image_url', { length: 2048 }),
});
