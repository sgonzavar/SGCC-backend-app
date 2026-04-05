// src/modules/exams/infrastructure/interfaces/authenticated-request.interface.ts

import { Request } from 'express';
import type { ValidatedUser } from '../../../auth/infrastructure/strategies/jwt.strategy';

export interface AuthenticatedRequest extends Request {
  user: ValidatedUser;
}
