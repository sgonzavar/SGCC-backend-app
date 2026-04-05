// src/modules/exams/domain/events/exam-value-out-of-range.event.ts

import { AlertSeverity, Disease } from '../../../../shared/domain/enums';

export class ExamValueOutOfRangeEvent {
  public readonly eventName = 'exam.value.out-of-range';

  constructor(
    public readonly examId: string,
    public readonly patientId: string,
    public readonly diagnosisId: string,
    public readonly disease: Disease,
    public readonly parameterName: string,
    public readonly value: number,
    public readonly unit: string,
    public readonly severity: AlertSeverity,
    public readonly message: string,
    public readonly occurredAt: Date,
  ) {}
}
