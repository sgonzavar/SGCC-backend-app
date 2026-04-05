// src/modules/exams/application/list-patient-exams.use-case.ts

import { Inject, Injectable } from '@nestjs/common';
import type { IExamRepository } from '../domain/exam.repository.port';
import { EXAM_REPOSITORY } from '../domain/exam.repository.port';
import { Exam } from '../domain/exam.entity';

@Injectable()
export class ListPatientExamsUseCase {
  constructor(
    @Inject(EXAM_REPOSITORY)
    private readonly examRepository: IExamRepository,
  ) {}

  async execute(patientId: string, limit?: number): Promise<Exam[]> {
    return this.examRepository.findByPatientId(patientId, limit);
  }
}
