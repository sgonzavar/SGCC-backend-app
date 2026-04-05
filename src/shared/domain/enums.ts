// src/shared/domain/enums.ts

export enum RiskLevel {
  LOW = 'LOW',
  MEDIUM = 'MEDIUM',
  HIGH = 'HIGH',
}

export enum AlertSeverity {
  LOW = 'LOW',
  MEDIUM = 'MEDIUM',
  HIGH = 'HIGH',
}

export enum Disease {
  DIABETES = 'DIABETES',
  HYPERTENSION = 'HYPERTENSION',
}

export enum ControlStatus {
  PENDING = 'PENDING',
  COMPLETED = 'COMPLETED',
  EXPIRED = 'EXPIRED',
}

export enum DiagnosisStatus {
  ACTIVE = 'ACTIVE',
  INACTIVE = 'INACTIVE',
}

export enum NoteType {
  EVOLUTION = 'EVOLUTION',
  ADMISSION = 'ADMISSION',
  DISCHARGE = 'DISCHARGE',
}
