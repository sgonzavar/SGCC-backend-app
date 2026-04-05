// src/modules/auth/application/login-user.use-case.ts

import { Inject, Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { ConfigService } from '@nestjs/config';
import * as bcrypt from 'bcrypt';
import type { IUserRepository } from '../../users/domain/user.repository.port';
import { USER_REPOSITORY } from '../../users/domain/user.repository.port';
import { User } from '../../users/domain/user.entity';
import { AuthToken } from '../domain/auth-token.value-object';
import { LoginDto } from '../infrastructure/dto/login.dto';

// LoginResult incluye tanto el token como el usuario para permitir
// que el controlador construya el AuthResponseDto completo.
export interface LoginResult {
  token: AuthToken;
  user: User;
}

@Injectable()
export class LoginUserUseCase {
  constructor(
    @Inject(USER_REPOSITORY)
    private readonly userRepository: IUserRepository,
    private readonly jwtService: JwtService,
    private readonly configService: ConfigService,
  ) {}

  async execute(dto: LoginDto): Promise<LoginResult> {
    const user = await this.userRepository.findByEmail(dto.email);
    if (!user) {
      // Mismo mensaje para no revelar si el email existe o no
      throw new UnauthorizedException('Credenciales inválidas');
    }

    const passwordMatches = await bcrypt.compare(dto.password, user.passwordHash);
    if (!passwordMatches) {
      throw new UnauthorizedException('Credenciales inválidas');
    }

    const accessToken = this.jwtService.sign({
      sub: user.id,
      email: user.email,
      role: user.role,
    });

    const expiresIn = this.configService.get<string>('JWT_EXPIRES_IN') ?? '24h';
    const token = new AuthToken(accessToken, 'Bearer', expiresIn);

    return { token, user };
  }
}
