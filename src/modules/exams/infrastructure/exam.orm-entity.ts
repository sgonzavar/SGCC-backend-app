// src/modules/exams/infrastructure/exam.orm-entity.ts

import {
  Column,
  CreateDateColumn,
  Entity,
  PrimaryGeneratedColumn,
} from 'typeorm';
import { Disease } from '../../../shared/domain/enums';

@Entity('exams')
export class ExamOrmEntity {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @Column({ name: 'patient_id' })
  patientId!: string;

  @Column({ name: 'diagnosis_id' })
  diagnosisId!: string;

  @Column({ type: 'enum', enum: Disease })
  disease!: Disease;

  @Column({ name: 'parameter_name' })
  parameterName!: string;

  // float evita la conversión string - number que hace TypeORM con decimal/numeric
  @Column({ type: 'float' })
  value!: number;

  @Column()
  unit!: string;

  @Column({ name: 'exam_date', type: 'timestamp' })
  examDate!: Date;

  @Column({ name: 'is_out_of_range', default: false })
  isOutOfRange!: boolean;

  @Column({ name: 'registered_by_user_id' })
  registeredByUserId!: string;

  @CreateDateColumn({ name: 'created_at' })
  createdAt!: Date;
}
