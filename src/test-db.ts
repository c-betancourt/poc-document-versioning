import 'dotenv/config';
import { DataSource } from 'typeorm';

const ds = new DataSource({
  type: 'postgres',
  host: process.env.DB_HOST,
  port: Number(process.env.DB_PORT),
  username: process.env.DB_USER,
  password: process.env.DB_PASS,
  database: process.env.DB_NAME,
});

async function test() {
  try {
    await ds.initialize();
    console.log('✅ CONEXIÓN OK DESDE TEST');
    await ds.destroy();
  } catch (err) {
    console.error('❌ ERROR DE CONEXIÓN:', err);
  }
}

test();