// src/modules/exams/exams.module.ts

import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

// Infrastructure — ORM
import { ExamOrmEntity } from './infrastructure/exam.orm-entity';
import { ExamRepository } from './infrastructure/exam.repository';
import { SimpleThresholdEvaluator } from './infrastructure/evaluators/simple-threshold-evaluator';

// Domain — tokens de inyección
import { EXAM_REPOSITORY } from './domain/exam.repository.port';
import { THRESHOLD_EVALUATOR } from '../thresholds/domain/threshold-evaluation.strategy.port';

// Application — casos de uso
import { RegisterExamUseCase } from './application/register-exam.use-case';
import { ListPatientExamsUseCase } from './application/list-patient-exams.use-case';
import { GetExamUseCase } from './application/get-exam.use-case';

// Infrastructure — controller
import { ExamController } from './infrastructure/exam.controller';

// Módulos externos
import { AuthModule } from '../auth/auth.module';

@Module({
  imports: [
    TypeOrmModule.forFeature([ExamOrmEntity]),
    AuthModule, // provee JwtAuthGuard para proteger los endpoints
  ],
  controllers: [ExamController],
  providers: [
    // ── Casos de uso ────────────────────────────────────────────────────────
    RegisterExamUseCase,
    ListPatientExamsUseCase,
    GetExamUseCase,

    // ── Adaptadores (implementan los puertos del dominio) ────────────────────
    { provide: EXAM_REPOSITORY, useClass: ExamRepository },

    // Evaluador de umbrales con rangos clínicos predefinidos en código.
    // Cuando ThresholdsModule esté construido, este provider se reemplazará por
    // una implementación que lee umbrales configurables desde la base de datos.
    { provide: THRESHOLD_EVALUATOR, useClass: SimpleThresholdEvaluator },
  ],
})
export class ExamsModule {}
