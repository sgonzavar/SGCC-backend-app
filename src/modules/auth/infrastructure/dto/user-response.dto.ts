// src/modules/auth/infrastructure/dto/user-response.dto.ts

import { UserRole } from '../../../users/domain/user.entity';

export class UserResponseDto {
  id!: string;
  email!: string;
  firstName!: string;
  lastName!: string;
  role!: UserRole;
  createdAt!: Date;
}
