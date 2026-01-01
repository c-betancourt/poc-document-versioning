import 'reflect-metadata';
import express from 'express';
import path from 'path';
import dotenv from 'dotenv';

import { AppDataSource } from './config/data-source';
import documentRoutes from './modules/documents/routes';

dotenv.config({
  path: path.resolve(process.cwd(), '.env'),
});

export const app = express();

/* Middlewares */
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

/* Servir archivos estáticos */
app.use(express.static(path.resolve(process.cwd(), 'public')));
app.use('/uploads', express.static(path.resolve(process.cwd(), 'uploads')));

/* Página principal */
app.get('/', (_req, res) => {
  res.sendFile(path.resolve(process.cwd(), 'public', 'index.html'));
});

/* Health */
app.get('/health', (_req, res) => {
  res.json({
    status: 'ok',
    service: 'document-versioning-api',
    timestamp: new Date().toISOString(),
  });
});

/* API */
app.use('/api', documentRoutes);

/* DB init */
export async function initApp(): Promise<void> {
  if (!AppDataSource.isInitialized) {
    await AppDataSource.initialize();
    console.log('✅ Base de datos conectada');
  }
}
