import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import cookieParser from 'cookie-parser';
import { EnvConfig } from './config/env-config';
import { ValidationPipe } from '@nestjs/common';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);


  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,               // elimina propiedades extra
      forbidNonWhitelisted: true,    // si llegan props no permitidas, lanza 400
      transform: true,               // convierte payloads al tipo del DTO
      transformOptions: {
        enableImplicitConversion: true, // convierte "1" -> 1, "true" -> true, etc.
      },
      validationError: { target: false, value: false }, // respuestas más limpias
      // exceptionFactory: (errors) => new BadRequestException(errors), // opcional: formato custom
    }),
  );

  app.enableCors({
    origin: ['http://localhost:5173'],
    credentials: true,
  })

  app.use(cookieParser());

  await app.listen(EnvConfig.port ?? 3000);
}
bootstrap();
