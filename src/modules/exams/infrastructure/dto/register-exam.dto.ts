// src/modules/exams/infrastructure/dto/register-exam.dto.ts

import {
  IsDateString,
  IsEnum,
  IsNotEmpty,
  IsNumber,
  IsOptional,
  IsString,
  IsUUID,
  Min,
} from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { Disease } from '../../../../shared/domain/enums';

export class RegisterExamDto {
  @ApiProperty({ example: 'uuid-del-paciente' })
  @IsUUID()
  @IsNotEmpty()
  patientId!: string;

  @ApiProperty({ example: 'uuid-del-diagnostico' })
  @IsUUID()
  @IsNotEmpty()
  diagnosisId!: string;

  @ApiProperty({ enum: Disease, example: Disease.DIABETES })
  @IsEnum(Disease)
  @IsNotEmpty()
  disease!: Disease;

  @ApiProperty({ example: 'glucosa' })
  @IsString()
  @IsNotEmpty()
  parameterName!: string;

  @ApiProperty({ example: 145.5 })
  @IsNumber()
  @Min(0)
  value!: number;

  @ApiProperty({ example: 'mg/dL' })
  @IsString()
  @IsNotEmpty()
  unit!: string;

  @ApiPropertyOptional({ example: '2026-04-05T10:00:00.000Z' })
  @IsDateString()
  @IsOptional()
  examDate?: string;
}
