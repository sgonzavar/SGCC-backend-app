// src/modules/thresholds/domain/threshold-evaluation.strategy.port.ts

import { Disease } from '../../../shared/domain/enums';
import { ThresholdEvaluationResult } from './threshold-evaluation.result';

export const THRESHOLD_EVALUATOR = 'THRESHOLD_EVALUATOR';

export interface IThresholdEvaluationStrategy {
  evaluate(value: number, parameterName: string): ThresholdEvaluationResult;
  supportsDisease(disease: Disease): boolean;
}
