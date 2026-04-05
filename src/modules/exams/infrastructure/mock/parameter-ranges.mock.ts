// src/modules/exams/infrastructure/mock/parameter-ranges.mock.ts
//
// Data estática de rangos clínicos de referencia.
// Se usa mientras ThresholdsModule no esté construido.
// Cuando esté disponible, esta data se migrará a la base de datos
// y el evaluador la leerá dinámicamente.

import { ParameterRange } from '../interfaces/parameter-range.interface';

export const PARAMETER_RANGES: Record<string, ParameterRange> = {
  glucosa: {
    min: 70,
    max: 100,
    criticalMin: 50,
    criticalMax: 200,
    unit: 'mg/dL',
  },
  hba1c: {
    min: 4.0,
    max: 5.6,
    criticalMin: 0,
    criticalMax: 9.0,
    unit: '%',
  },
  sistolica: {
    min: 90,
    max: 120,
    criticalMin: 80,
    criticalMax: 180,
    unit: 'mmHg',
  },
  diastolica: {
    min: 60,
    max: 80,
    criticalMin: 50,
    criticalMax: 120,
    unit: 'mmHg',
  },
};
