// src/modules/auth/auth.module.ts

import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { JwtModule } from '@nestjs/jwt';
import { PassportModule } from '@nestjs/passport';
import { ConfigModule, ConfigService } from '@nestjs/config';
import type { StringValue } from 'ms';
import { UserOrmEntity } from '../users/infrastructure/user.orm-entity';
import { UserRepository } from '../users/infrastructure/user.repository';
import { USER_REPOSITORY } from '../users/domain/user.repository.port';
import { RegisterUserUseCase } from './application/register-user.use-case';
import { LoginUserUseCase } from './application/login-user.use-case';
import { JwtStrategy } from './infrastructure/strategies/jwt.strategy';
import { JwtAuthGuard } from './infrastructure/guards/jwt-auth.guard';
import { RolesGuard } from './infrastructure/guards/roles.guard';
import { AuthController } from './infrastructure/auth.controller';

@Module({
  imports: [
    TypeOrmModule.forFeature([UserOrmEntity]),
    PassportModule.register({ defaultStrategy: 'jwt' }),
    JwtModule.registerAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (config: ConfigService) => ({
        secret: config.get<string>('JWT_SECRET'),
        signOptions: {
          // StringValue es el tipo branded de 'ms' que acepta @nestjs/jwt
          expiresIn: (config.get<string>('JWT_EXPIRES_IN') ?? '24h') as StringValue,
        },
      }),
    }),
  ],
  controllers: [AuthController],
  providers: [
    RegisterUserUseCase,
    LoginUserUseCase,
    JwtStrategy,
    JwtAuthGuard,
    RolesGuard,
    { provide: USER_REPOSITORY, useClass: UserRepository },
  ],
  // Exporta guards y JwtModule para que otros módulos puedan proteger sus rutas
  exports: [JwtAuthGuard, RolesGuard, JwtModule],
})
export class AuthModule {}
