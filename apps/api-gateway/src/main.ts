/**
 * API Gateway - Main Entry Point
 * Port: 8000
 * Routes all requests to microservices
 * Charset: UTF-8mb4
 */

import { NestFactory } from '@nestjs/core';
import { ValidationPipe } from '@nestjs/common';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // Global validation pipe
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
    }),
  );

  // Enable CORS
  app.enableCors({
    origin: process.env.CORS_ORIGIN || '*',
    credentials: true,
  });

  const port = process.env.API_GATEWAY_PORT || 8000;
  await app.listen(port);

  console.log(`✓ API Gateway running on port ${port}`);
  console.log(`✓ Charset: UTF-8mb4`);
  console.log(`✓ Routes all requests to microservices`);
  console.log(`✓ Environment: ${process.env.NODE_ENV || 'development'}`);
  console.log(`✓ Health check: http://localhost:${port}/health`);
  console.log(`✓ Service info: http://localhost:${port}/info`);
}

bootstrap().catch((err) => {
  console.error('Failed to start API Gateway:', err);
  process.exit(1);
});

