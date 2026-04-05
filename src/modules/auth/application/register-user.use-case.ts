// src/modules/auth/application/register-user.use-case.ts

import { ConflictException, Inject, Injectable } from '@nestjs/common';
import * as bcrypt from 'bcrypt';
import type { IUserRepository } from '../../users/domain/user.repository.port';
import { USER_REPOSITORY } from '../../users/domain/user.repository.port';
import { User, UserRole } from '../../users/domain/user.entity';
import { RegisterUserDto } from '../infrastructure/dto/register-user.dto';

@Injectable()
export class RegisterUserUseCase {
  constructor(
    @Inject(USER_REPOSITORY)
    private readonly userRepository: IUserRepository,
  ) {}

  async execute(dto: RegisterUserDto): Promise<User> {
    const exists = await this.userRepository.existsByEmail(dto.email);
    if (exists) {
      throw new ConflictException('El email ya está registrado');
    }

    const saltRounds = 10;
    const passwordHash = await bcrypt.hash(dto.password, saltRounds);

    const user = new User(
      crypto.randomUUID(),
      dto.email,
      passwordHash,
      dto.role ?? UserRole.DOCTOR,
      dto.firstName,
      dto.lastName,
      new Date(),
    );

    return this.userRepository.save(user);
  }
}
