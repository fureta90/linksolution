import { NestFactory } from '@nestjs/core';
import { SwaggerModule, DocumentBuilder } from '@nestjs/swagger';
import { ValidationPipe } from '@nestjs/common';
import { NestExpressApplication } from '@nestjs/platform-express';
import { join } from 'path';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create<NestExpressApplication>(AppModule);

  // Servir archivos estáticos (CSS, JS, imágenes)
  app.useStaticAssets(join(__dirname, 'public'));

  // Validación global
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
    }),
  );

  // Configuración de Swagger con autenticación
  const config = new DocumentBuilder()
    .setTitle('FindControl - API Services')
    .setDescription('Plataforma de servicios y endpoints para integración de aplicaciones')
    .setVersion('1.0')
    .addTag('API', 'Endpoints principales')
    .addTag('Leads', 'Gestión de leads')
    .addTag('Auth', 'Generar Token')
    .addBearerAuth(
      {
        type: 'http',
        scheme: 'bearer',
        bearerFormat: 'Token',
        description: 'Ingresá tu API Token',
      },
      'access-token',
    )
    .addApiKey(
      {
        type: 'apiKey',
        name: 'X-API-Key',
        in: 'header',
        description: 'API Key en header',
      },
      'api-key',
    )
    .build();

  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('swagger', app, document, {
    customSiteTitle: 'API Services - Swagger',
    customCss: `
      .swagger-ui .topbar { display: none }
      .swagger-ui .info .title { color: #42A1F1 }
    `,
    swaggerOptions: {
      persistAuthorization: true,
    },
  });

  // CORS
  app.enableCors();

  const port = process.env.PORT || 3005;
  await app.listen(port);
  
  console.log(`🚀 Application running on: http://localhost:${port}`);
  console.log(`📚 Swagger documentation: http://localhost:${port}/swagger`);
}
bootstrap();
