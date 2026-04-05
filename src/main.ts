// src/main.ts
import { NestFactory } from '@nestjs/core';
import { ValidationPipe, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { AppModule } from './app.module';

async function bootstrap(): Promise<void> {
  const app = await NestFactory.create(AppModule);
  const config = app.get(ConfigService);
  const logger = new Logger('Bootstrap');

  // Validación global
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true, // elimina propiedades no decoradas
      forbidNonWhitelisted: true, // lanza error si llegan propiedades extra
      transform: true, // transforma payloads al tipo del DTO
    }),
  );

  // CORS — en producción restringir origin a dominios permitidos
  app.enableCors({
    origin: '*',
  });

  const port = config.get<number>('PORT') ?? 3000;
  await app.listen(port);

  logger.log(`SGCC API corriendo en: http://localhost:${port}`);
}

bootstrap();
