// src/modules/auth/infrastructure/dto/auth-response.dto.ts

import { UserRole } from '../../../users/domain/user.entity';

export class AuthUserDto {
  id!: string;
  email!: string;
  firstName!: string;
  lastName!: string;
  role!: UserRole;
}

export class AuthResponseDto {
  accessToken!: string;
  tokenType!: string;
  expiresIn!: string;
  user!: AuthUserDto;
}
