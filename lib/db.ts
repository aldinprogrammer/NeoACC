import { drizzle } from 'drizzle-orm/mysql2';
import mysql from 'mysql2/promise';
import * as schema from './schema';

const databaseUrl = process.env.DATABASE_URL;

if (!databaseUrl && process.env.NODE_ENV === 'production') {
  console.warn('WARNING: DATABASE_URL is not set. Database connections will fail.');
}

// Create the connection pool
const poolConnection = mysql.createPool(databaseUrl || 'mysql://root:password@localhost:3306/neoacc');

export const db = drizzle(poolConnection, { schema, mode: 'default' });
