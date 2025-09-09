import { Module } from '@nestjs/common';
import { AuthService } from './auth.service';
import { AuthController } from './auth.controller';
import { UsersModule } from 'src/users/users.module';
import { PassportModule } from '@nestjs/passport';
import { JwtModule } from '@nestjs/jwt';
import { EnvConfig } from 'src/config/env-config';
import { LocalStrategy } from './strategies/local.strategy';
import { jwtStrategy } from './strategies/jwt.strategy';
import { APP_GUARD } from '@nestjs/core';
import { JwtAuthGuard } from './guards/jwt.guard';
import { ModuleAccessGuard } from './guard/module-access.guard';
import { GoogleStrategy } from './strategies/google.strategy';
import { AccountService } from './social/accounts.service';
import { SocialAuthService } from './social/social-auth.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Account } from 'src/users/entities/accounts.entity';

@Module({
  imports: [UsersModule, PassportModule,
    JwtModule.register({
      secret: EnvConfig.jwtSecret,
      signOptions: { expiresIn: EnvConfig.timeAccess },
    }),
    TypeOrmModule.forFeature([Account]),

  ],
  controllers: [AuthController],
  providers: [AuthService, LocalStrategy, jwtStrategy, GoogleStrategy, AccountService, SocialAuthService,

    { provide: APP_GUARD, useClass: JwtAuthGuard },
    // 2° Autorización por módulo
    { provide: APP_GUARD, useClass: ModuleAccessGuard },
  ],
})
export class AuthModule { }
