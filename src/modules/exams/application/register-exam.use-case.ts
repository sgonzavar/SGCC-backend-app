// src/modules/exams/application/register-exam.use-case.ts

import { Inject, Injectable } from '@nestjs/common';
import { EventEmitter2 } from '@nestjs/event-emitter';
import type { IExamRepository } from '../domain/exam.repository.port';
import { EXAM_REPOSITORY } from '../domain/exam.repository.port';
import type { IThresholdEvaluationStrategy } from '../../thresholds/domain/threshold-evaluation.strategy.port';
import { THRESHOLD_EVALUATOR } from '../../thresholds/domain/threshold-evaluation.strategy.port';
import { Exam } from '../domain/exam.entity';
import { ExamValueOutOfRangeEvent } from '../domain/events/exam-value-out-of-range.event';
import { RegisterExamDto } from '../infrastructure/dto/register-exam.dto';

@Injectable()
export class RegisterExamUseCase {
  constructor(
    @Inject(EXAM_REPOSITORY)
    private readonly examRepository: IExamRepository,
    @Inject(THRESHOLD_EVALUATOR)
    private readonly thresholdEvaluator: IThresholdEvaluationStrategy,
    private readonly eventEmitter: EventEmitter2,
  ) {}

  async execute(dto: RegisterExamDto, registeredByUserId: string): Promise<Exam> {
    // 1. Evaluar si el valor supera los umbrales clínicos
    const evaluation = this.thresholdEvaluator.evaluate(dto.value, dto.parameterName);

    // 2. Crear la entidad de dominio (inmutable)
    const exam = new Exam(
      crypto.randomUUID(),
      new Date(),
      dto.patientId,
      dto.diagnosisId,
      dto.disease,
      dto.parameterName,
      dto.value,
      dto.unit,
      dto.examDate ? new Date(dto.examDate) : new Date(),
      evaluation.isOutOfRange,
      registeredByUserId,
    );

    // 3. Persistir
    const saved = await this.examRepository.save(exam);

    // 4. Emitir evento de dominio si el valor está fuera de rango
    //    El módulo de alertas escuchará este evento para generar una alerta
    if (evaluation.isOutOfRange && evaluation.severity !== null) {
      const event = new ExamValueOutOfRangeEvent(
        saved.id,
        saved.patientId,
        saved.diagnosisId,
        saved.disease,
        saved.parameterName,
        saved.value,
        saved.unit,
        evaluation.severity,
        evaluation.message,
        new Date(),
      );
      this.eventEmitter.emit(event.eventName, event);
    }

    return saved;
  }
}
