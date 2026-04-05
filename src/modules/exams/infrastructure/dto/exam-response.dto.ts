// src/modules/exams/infrastructure/dto/exam-response.dto.ts

import { ApiProperty } from '@nestjs/swagger';
import { Disease } from '../../../../shared/domain/enums';

export class ExamResponseDto {
  @ApiProperty()
  id!: string;

  @ApiProperty()
  patientId!: string;

  @ApiProperty()
  diagnosisId!: string;

  @ApiProperty({ enum: Disease })
  disease!: Disease;

  @ApiProperty()
  parameterName!: string;

  @ApiProperty()
  value!: number;

  @ApiProperty()
  unit!: string;

  @ApiProperty()
  examDate!: Date;

  @ApiProperty()
  isOutOfRange!: boolean;

  @ApiProperty()
  registeredByUserId!: string;

  @ApiProperty()
  createdAt!: Date;
}
