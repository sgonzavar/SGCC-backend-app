// src/modules/thresholds/domain/threshold-evaluation.result.ts

import { AlertSeverity } from '../../../shared/domain/enums';

export interface ThresholdEvaluationResult {
  isOutOfRange: boolean;
  severity: AlertSeverity | null; // null si el valor está dentro del rango normal
  message: string;
}
