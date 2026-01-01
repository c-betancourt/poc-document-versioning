import 'reflect-metadata';
import express from 'express';
import path from 'path';
import dotenv from 'dotenv';

import { AppDataSource } from './config/data-source';
import documentRoutes from './modules/documents/routes';

/**
 * Cargar variables de entorno ANTES de cualquier uso
 */
dotenv.config({
  path: path.resolve(process.cwd(), '.env'),
});

export const app = express();

/**
 * Middlewares base
 */
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

/**
 * Archivos estáticos (uploads / public)
 */
app.use('/public', express.static(path.resolve(process.cwd(), 'public')));
app.use('/uploads', express.static(path.resolve(process.cwd(), 'uploads')));

/**
 * Health check
 */
app.get('/health', (_req, res) => {
  res.status(200).json({
    status: 'ok',
    service: 'document-versioning-api',
    timestamp: new Date().toISOString(),
  });
});

/**
 * Rutas principales
 */
app.use('/api', documentRoutes);

/**
 * Inicialización de base de datos
 */
export async function initApp(): Promise<void> {
  if (!AppDataSource.isInitialized) {
    await AppDataSource.initialize();
    console.log('✅ Base de datos conectada');
  }
}
