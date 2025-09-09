import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { UsersModule } from './users/users.module';
import { ConfigModule } from '@nestjs/config';
import { AuthModule } from './auth/auth.module';
import { TypeOrmModule } from '@nestjs/typeorm';
import { EnvConfig } from './config/env-config';
import { User } from './users/entities/user.entity';
import { ProductsModule } from './products/products.module';
import { CommerceModule } from './commerce/commerce.module';


@Module({
  imports: [ConfigModule.forRoot({
    isGlobal: true
  }),


  TypeOrmModule.forRoot({
    type: 'postgres',
    host: EnvConfig.dbHost,
    port: Number(EnvConfig.dbPort),
    username: EnvConfig.dbUser,
    password: EnvConfig.dbPass,
    database: EnvConfig.dbName,
    // entities: [User], // o [__dirname + '/**/*.entity{.ts,.js}']
    entities: [__dirname + '/**/**/*.entity{.ts,.js}'],

    synchronize: false, // usa migraciones en prod
    logging: true,
  }),


    UsersModule, AuthModule, ProductsModule, CommerceModule],

  controllers: [AppController],

  providers: [AppService],
})
export class AppModule { }
