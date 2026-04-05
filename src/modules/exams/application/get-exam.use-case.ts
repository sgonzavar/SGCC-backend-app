// src/modules/exams/application/get-exam.use-case.ts

import { Inject, Injectable, NotFoundException } from '@nestjs/common';
import type { IExamRepository } from '../domain/exam.repository.port';
import { EXAM_REPOSITORY } from '../domain/exam.repository.port';
import { Exam } from '../domain/exam.entity';

@Injectable()
export class GetExamUseCase {
  constructor(
    @Inject(EXAM_REPOSITORY)
    private readonly examRepository: IExamRepository,
  ) {}

  async execute(id: string): Promise<Exam> {
    const exam = await this.examRepository.findById(id);
    if (!exam) {
      throw new NotFoundException('Examen no encontrado');
    }
    return exam;
  }
}
