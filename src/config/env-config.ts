// src/config/env-config.ts
import * as dotenv from 'dotenv';
dotenv.config(); // 👈 carga .env en process.env ANTES de leerlo

export const EnvConfig = {
  // Servidor
  port: parseInt(process.env.PORT ?? '3000', 10),
  jwtSecret: process.env.JWT_SECRET ?? '',
  timeAccess: process.env.TIME_ACCESS_TOKEN ?? '15m',

  // Database
  dbHost: process.env.DB_HOST ?? 'localhost',
  dbPort: parseInt(process.env.DB_PORT ?? '5432', 10),
  dbUser: process.env.DB_USER ?? 'postgres',
  dbPass: process.env.DB_PASS ?? '********',
  dbName: process.env.DB_NAME ?? '****',

  authClient: process.env.GOOGLE_CLIENT_ID,
  authClientSecret: process.env.GOOGLE_CLIENT_SECRET,
  authUrl: process.env.GOOGLE_CALLBACK_URL,

};
