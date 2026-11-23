import { NestFactory } from '@nestjs/core';
import { Logger } from '@nestjs/common';
import { AppModule } from './app.module';

async function bootstrap() {
  const logger = new Logger('Bootstrap');
  const app = await NestFactory.create(AppModule);

  // Global REST API version prefix
  app.setGlobalPrefix('api/v1');

  // Strict CORS configuration
  app.enableCors({
    origin: process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000',
    credentials: true,
    methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
  });

  const port = process.env.PORT || 4000;
  await app.listen(port);
  logger.log(`Experience Stays API listening on port ${port} with prefix /api/v1`);
}

bootstrap();
