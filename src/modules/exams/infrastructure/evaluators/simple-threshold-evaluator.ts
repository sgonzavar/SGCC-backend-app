// src/modules/exams/infrastructure/evaluators/simple-threshold-evaluator.ts
//
// Implementación temporal del Strategy Pattern para evaluación de umbrales.
// Usa rangos clínicos predefinidos en código.
//
// Cuando se construya ThresholdsModule, este provider será reemplazado por
// una implementación que lee los umbrales desde la base de datos, permitiendo
// configurarlos por enfermedad sin tocar el código.

import { Injectable } from '@nestjs/common';
import { AlertSeverity, Disease } from '../../../../shared/domain/enums';
import type { IThresholdEvaluationStrategy } from '../../../thresholds/domain/threshold-evaluation.strategy.port';
import type { ThresholdEvaluationResult } from '../../../thresholds/domain/threshold-evaluation.result';
import { PARAMETER_RANGES } from '../mock/parameter-ranges.mock';
// import type { ParameterRange } from '../interfaces/parameter-range.interface';

@Injectable()
export class SimpleThresholdEvaluator implements IThresholdEvaluationStrategy {
  evaluate(value: number, parameterName: string): ThresholdEvaluationResult {
    const range = PARAMETER_RANGES[parameterName.toLowerCase()];

    if (!range) {
      return {
        isOutOfRange: false,
        severity: null,
        message: `Parámetro '${parameterName}' sin umbral configurado`,
      };
    }

    if (value <= range.criticalMin || value >= range.criticalMax) {
      return {
        isOutOfRange: true,
        severity: AlertSeverity.HIGH,
        message: `${parameterName} en ${value} ${range.unit} está en nivel crítico (rango crítico: ${range.criticalMin}–${range.criticalMax})`,
      };
    }

    if (value < range.min || value > range.max) {
      return {
        isOutOfRange: true,
        severity: AlertSeverity.MEDIUM,
        message: `${parameterName} en ${value} ${range.unit} está fuera del rango normal (${range.min}–${range.max})`,
      };
    }

    return {
      isOutOfRange: false,
      severity: null,
      message: `${parameterName} en ${value} ${range.unit} dentro del rango normal`,
    };
  }

  supportsDisease(_disease: Disease): boolean {
    // Soporta todas las enfermedades con los rangos predefinidos
    return true;
  }
}
