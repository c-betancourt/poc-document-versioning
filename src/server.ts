import 'reflect-metadata';
import { app, initApp } from './app';

const PORT = Number(process.env.PORT) || 3000;

async function bootstrap() {
  try {
    await initApp();

    app.listen(PORT, () => {
      console.log(`🚀 API escuchando en http://localhost:${PORT}`);
    });
  } catch (error) {
    console.error('❌ Error iniciando la aplicación:', error);
    process.exit(1);
  }
}

bootstrap();
