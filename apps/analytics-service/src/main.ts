/**
 * Analytics Service - Main Entry Point
 * Port: 3004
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

  // Set global prefix
  app.setGlobalPrefix('api/v1');

  const port = process.env.ANALYTICS_SERVICE_PORT || 3004;
  await app.listen(port);

  console.log(`✓ Analytics Service running on port ${port}`);
  console.log(`✓ Charset: UTF-8mb4`);
  console.log(`✓ Database: MongoDB`);
  console.log(`✓ Environment: ${process.env.NODE_ENV || 'development'}`);
}

bootstrap().catch((err) => {
  console.error('Failed to start Analytics Service:', err);
  process.exit(1);
});

