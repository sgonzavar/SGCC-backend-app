// src/modules/users/domain/user.entity.ts

export enum UserRole {
  DOCTOR = 'DOCTOR',
  ADMIN = 'ADMIN',
}

export class User {
  constructor(
    public readonly id: string,
    public readonly email: string,
    public readonly passwordHash: string,
    public readonly role: UserRole,
    public readonly firstName: string,
    public readonly lastName: string,
    public readonly createdAt: Date,
  ) {}
}
