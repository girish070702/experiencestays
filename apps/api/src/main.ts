import { NestFactory } from '@nestjs/core';
import { Logger, ValidationPipe } from '@nestjs/common';
import cookieParser from 'cookie-parser';
import { AppModule } from './app.module';

async function bootstrap() {
  const logger = new Logger('Bootstrap');
  const app = await NestFactory.create(AppModule);

  // Cookie parser for secure HttpOnly session refresh tokens
  app.use(cookieParser());

  // Global REST API version prefix
  app.setGlobalPrefix('api/v1');

  // Authoritative DTO validation pipeline (strips unwhitelisted attributes)
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
    }),
  );

  // Strict CORS configuration (allow Expo Web dev ports only in non-production)
  const primaryOrigin = process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000';
  const allowedOrigins =
    process.env.NODE_ENV === 'production'
      ? [primaryOrigin]
      : [
          primaryOrigin,
          'http://localhost:8081',
          'http://localhost:8082',
          'http://127.0.0.1:8081',
          'http://127.0.0.1:8082',
        ];

  app.enableCors({
    origin: allowedOrigins,
    credentials: true,
    methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
  });

  const port = process.env.PORT || 4000;
  await app.listen(port);
  logger.log(`Experience Stays API listening on port ${port} with prefix /api/v1`);
}

bootstrap();
