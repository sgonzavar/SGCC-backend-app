// src/modules/auth/domain/auth-token.value-object.ts

export class AuthToken {
  constructor(
    public readonly accessToken: string,
    public readonly tokenType: string = 'Bearer',
    public readonly expiresIn: string,
  ) {}
}
