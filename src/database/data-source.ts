// src/database/data-source.ts
import 'reflect-metadata';
import { DataSource, DataSourceOptions } from 'typeorm';
import { SeederOptions } from 'typeorm-extension';

import { User } from '../users/entities/user.entity';
import { EnvConfig } from '../config/env-config';
import { Account } from '../users/entities/accounts.entity';

const options: DataSourceOptions & SeederOptions = {
  type: 'postgres',
  host: EnvConfig.dbHost,
  port: Number(EnvConfig.dbPort),
  username: EnvConfig.dbUser,
  password: EnvConfig.dbPass,
  database: EnvConfig.dbName,
  entities: [User, Account],
  synchronize: false,
  logging: true,
  migrations: ['src/database/migrations/*.ts'], // para generar migraciones en TS
  seeds: ['src/seeders/*.ts'],          // (solo para seeders)
};

const dataSource = new DataSource(options);

// 👇 Exporta SOLO una instancia:
export default dataSource;
