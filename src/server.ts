import 'reflect-metadata';
import path from 'path';
import dotenv from 'dotenv';

// Cargar variables de entorno ANTES de cualquier uso
dotenv.config({
  path: path.resolve(process.cwd(), '.env'),
});

import { app, initApp } from './app';

const PORT = Number(process.env.PORT) || 3000;

async function bootstrap() {
  try {
    console.log('🔧 Variables cargadas:', {
      DB_HOST: process.env.DB_HOST,
      DB_PORT: process.env.DB_PORT,
      DB_USER: process.env.DB_USER,
      DB_NAME: process.env.DB_NAME,
    });

    await initApp();

    app.listen(PORT, () => {
      console.log(`🚀 API escuchando en http://localhost:${PORT}`);
    });
  } catch (err) {
    console.error('❌ Error iniciando la aplicación:', err);
    process.exit(1);
  }
}

bootstrap();
