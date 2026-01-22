import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { NestExpressApplication } from '@nestjs/platform-express';
import * as path from 'path';

import { webcrypto } from 'crypto';

// Definir crypto global si no existe
if (!globalThis.crypto) {
  (globalThis as any).crypto = webcrypto;
}

async function bootstrap() {
  const app = await NestFactory.create<NestExpressApplication>(AppModule);

  // Configura Handlebars como motor de plantillas
  app.setBaseViewsDir(path.join(__dirname, '..', 'templates'));  // Ruta donde están las plantillas
  app.setViewEngine('hbs');  // Usa Handlebars como motor de plantillas
  // Servir archivos estáticos desde la carpeta 'public'
  app.useStaticAssets(path.join(__dirname, '..', 'public')); // Ruta de los archivos estáticos (CSS, imágenes, JS)

  app.enableCors();
  const PORT = 3005;
  const HOST = '0.0.0.0'; 
  app.listen(PORT, HOST, () => {
    console.log(`Running on http://${HOST}:${PORT}`);
  });
}
bootstrap();
