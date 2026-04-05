// src/modules/exams/infrastructure/exam.repository.ts

import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { FindManyOptions, Repository } from 'typeorm';
import { ExamOrmEntity } from './exam.orm-entity';
import { Exam } from '../domain/exam.entity';
import type { IExamRepository } from '../domain/exam.repository.port';

// Mapper
// Clase privada: solo existe dentro de este archivo.
// Responsabilidad única: traducir entre ORM entity y domain entity.

class ExamMapper {
  static toDomain(orm: ExamOrmEntity): Exam {
    return new Exam(
      orm.id,
      orm.createdAt,
      orm.patientId,
      orm.diagnosisId,
      orm.disease,
      orm.parameterName,
      orm.value,
      orm.unit,
      orm.examDate,
      orm.isOutOfRange,
      orm.registeredByUserId,
    );
  }

  static toOrm(exam: Exam): ExamOrmEntity {
    const orm = new ExamOrmEntity();
    orm.id = exam.id;
    orm.createdAt = exam.createdAt;
    orm.patientId = exam.patientId;
    orm.diagnosisId = exam.diagnosisId;
    orm.disease = exam.disease;
    orm.parameterName = exam.parameterName;
    orm.value = exam.value;
    orm.unit = exam.unit;
    orm.examDate = exam.examDate;
    orm.isOutOfRange = exam.isOutOfRange;
    orm.registeredByUserId = exam.registeredByUserId;
    return orm;
  }
}

// Repositorio

@Injectable()
export class ExamRepository implements IExamRepository {
  constructor(
    @InjectRepository(ExamOrmEntity)
    private readonly repository: Repository<ExamOrmEntity>,
  ) {}

  async findById(id: string): Promise<Exam | null> {
    const orm = await this.repository.findOne({ where: { id } });
    return orm ? ExamMapper.toDomain(orm) : null;
  }

  async findByPatientId(patientId: string, limit?: number): Promise<Exam[]> {
    const options: FindManyOptions<ExamOrmEntity> = {
      where: { patientId },
      order: { examDate: 'DESC' },
    };
    if (limit !== undefined) {
      options.take = limit;
    }
    const orms = await this.repository.find(options);
    return orms.map(ExamMapper.toDomain);
  }

  async findByDiagnosisId(diagnosisId: string): Promise<Exam[]> {
    const orms = await this.repository.find({
      where: { diagnosisId },
      order: { examDate: 'DESC' },
    });
    return orms.map(ExamMapper.toDomain);
  }

  async findOutOfRangeByPatientId(patientId: string): Promise<Exam[]> {
    const orms = await this.repository.find({
      where: { patientId, isOutOfRange: true },
      order: { examDate: 'DESC' },
    });
    return orms.map(ExamMapper.toDomain);
  }

  async save(exam: Exam): Promise<Exam> {
    const orm = ExamMapper.toOrm(exam);
    const saved = await this.repository.save(orm);
    return ExamMapper.toDomain(saved);
  }
}
