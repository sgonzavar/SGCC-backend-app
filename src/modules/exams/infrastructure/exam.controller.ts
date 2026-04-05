// src/modules/exams/infrastructure/exam.controller.ts

import {
  Body,
  Controller,
  Get,
  HttpCode,
  HttpStatus,
  Param,
  Post,
  Request,
  UseGuards,
} from '@nestjs/common';
import {
  ApiBearerAuth,
  ApiOperation,
  ApiParam,
  ApiResponse,
  ApiTags,
} from '@nestjs/swagger';
import { JwtAuthGuard } from '../../auth/infrastructure/guards/jwt-auth.guard';
import type { AuthenticatedRequest } from './interfaces/authenticated-request.interface';
import { RegisterExamUseCase } from '../application/register-exam.use-case';
import { ListPatientExamsUseCase } from '../application/list-patient-exams.use-case';
import { GetExamUseCase } from '../application/get-exam.use-case';
import { RegisterExamDto } from './dto/register-exam.dto';
import { ExamResponseDto } from './dto/exam-response.dto';
import { Exam } from '../domain/exam.entity';

@ApiTags('Exams')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard) // todos los endpoints requieren JWT
@Controller('exams')
export class ExamController {
  constructor(
    private readonly registerExamUseCase: RegisterExamUseCase,
    private readonly listPatientExamsUseCase: ListPatientExamsUseCase,
    private readonly getExamUseCase: GetExamUseCase,
  ) {}

  @Post()
  @HttpCode(HttpStatus.CREATED)
  @ApiOperation({ summary: 'Registrar un nuevo examen clínico' })
  @ApiResponse({ status: 201, type: ExamResponseDto })
  @ApiResponse({ status: 400, description: 'Datos inválidos' })
  @ApiResponse({ status: 401, description: 'No autenticado' })
  async register(
    @Body() dto: RegisterExamDto,
    @Request() req: AuthenticatedRequest,
  ): Promise<ExamResponseDto> {
    const exam = await this.registerExamUseCase.execute(dto, req.user.userId);
    return this.toResponseDto(exam);
  }

  @Get('patient/:patientId')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Listar exámenes de un paciente' })
  @ApiParam({ name: 'patientId', type: 'string' })
  @ApiResponse({ status: 200, type: [ExamResponseDto] })
  @ApiResponse({ status: 401, description: 'No autenticado' })
  async listByPatient(
    @Param('patientId') patientId: string,
  ): Promise<ExamResponseDto[]> {
    const exams = await this.listPatientExamsUseCase.execute(patientId);
    return exams.map((exam) => this.toResponseDto(exam));
  }

  @Get(':id')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Obtener un examen por ID' })
  @ApiParam({ name: 'id', type: 'string' })
  @ApiResponse({ status: 200, type: ExamResponseDto })
  @ApiResponse({ status: 404, description: 'Examen no encontrado' })
  @ApiResponse({ status: 401, description: 'No autenticado' })
  async getById(@Param('id') id: string): Promise<ExamResponseDto> {
    const exam = await this.getExamUseCase.execute(id);
    return this.toResponseDto(exam);
  }

  // ── Mapper privado: dominio → DTO de respuesta ───────────────────────────
  private toResponseDto(exam: Exam): ExamResponseDto {
    return {
      id: exam.id,
      patientId: exam.patientId,
      diagnosisId: exam.diagnosisId,
      disease: exam.disease,
      parameterName: exam.parameterName,
      value: exam.value,
      unit: exam.unit,
      examDate: exam.examDate,
      isOutOfRange: exam.isOutOfRange,
      registeredByUserId: exam.registeredByUserId,
      createdAt: exam.createdAt,
    };
  }
}
