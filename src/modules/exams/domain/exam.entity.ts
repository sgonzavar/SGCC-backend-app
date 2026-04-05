// src/modules/exams/domain/exam.entity.ts

import { BaseEntity } from '../../../shared/domain/base.entity';
import { Disease } from '../../../shared/domain/enums';

export class Exam extends BaseEntity {
  constructor(
    id: string,
    createdAt: Date,
    public readonly patientId: string,
    public readonly diagnosisId: string,
    public readonly disease: Disease,
    public readonly parameterName: string,
    public readonly value: number,
    public readonly unit: string,
    public readonly examDate: Date,
    public readonly isOutOfRange: boolean,
    public readonly registeredByUserId: string,
  ) {
    super(id, createdAt);
  }
}
