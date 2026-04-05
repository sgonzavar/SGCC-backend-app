// src/modules/exams/domain/exam.repository.port.ts

import { Exam } from './exam.entity';

export const EXAM_REPOSITORY = 'EXAM_REPOSITORY';

export interface IExamRepository {
  findById(id: string): Promise<Exam | null>;
  findByPatientId(patientId: string, limit?: number): Promise<Exam[]>;
  findByDiagnosisId(diagnosisId: string): Promise<Exam[]>;
  findOutOfRangeByPatientId(patientId: string): Promise<Exam[]>;
  save(exam: Exam): Promise<Exam>;
}
