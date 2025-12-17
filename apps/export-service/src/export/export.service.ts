/**
 * Export Service
 * Handles export requests, async job processing
 * Supports Excel, PDF, JSON, CSV formats
 * Charset: UTF-8mb4
 */

import { Injectable, BadRequestException, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { ExportJob, ExportFormat, ExportStatus } from './export.entity';

export interface CreateExportDto {
  questionnaireId: number;
  requesterId: number;
  format: ExportFormat;
}

@Injectable()
export class ExportService {
  constructor(
    @InjectRepository(ExportJob)
    private readonly exportRepository: Repository<ExportJob>,
  ) {}

  /**
   * Create export job
   */
  async createExportJob(createDto: CreateExportDto): Promise<ExportJob> {
    // Validate format
    if (!Object.values(ExportFormat).includes(createDto.format)) {
      throw new BadRequestException('导出格式无效');
    }

    const exportJob = this.exportRepository.create({
      questionnaireId: createDto.questionnaireId,
      requesterId: createDto.requesterId,
      format: createDto.format,
      status: ExportStatus.PENDING,
      retryCount: 0,
    });

    return this.exportRepository.save(exportJob);
  }

  /**
   * Get export job by ID
   */
  async getExportJob(id: number): Promise<ExportJob> {
    const exportJob = await this.exportRepository.findOne({
      where: { id },
    });

    if (!exportJob) {
      throw new NotFoundException('导出任务未找到');
    }

    return exportJob;
  }

  /**
   * Get export jobs for questionnaire
   */
  async getExportJobsByQuestionnaire(
    questionnaireId: number,
    page: number = 1,
    limit: number = 10,
  ): Promise<{ data: ExportJob[]; total: number }> {
    const [jobs, total] = await this.exportRepository.findAndCount({
      where: { questionnaireId },
      skip: (page - 1) * limit,
      take: limit,
      order: { createdAt: 'DESC' },
    });

    return { data: jobs, total };
  }

  /**
   * Get export jobs by requester
   */
  async getExportJobsByRequester(
    requesterId: number,
    page: number = 1,
    limit: number = 10,
  ): Promise<{ data: ExportJob[]; total: number }> {
    const [jobs, total] = await this.exportRepository.findAndCount({
      where: { requesterId },
      skip: (page - 1) * limit,
      take: limit,
      order: { createdAt: 'DESC' },
    });

    return { data: jobs, total };
  }

  /**
   * Update export job status
   */
  async updateExportJobStatus(
    id: number,
    status: ExportStatus,
    filePath?: string,
    errorMessage?: string,
  ): Promise<ExportJob> {
    const exportJob = await this.getExportJob(id);

    exportJob.status = status;
    if (filePath) exportJob.filePath = filePath;
    if (errorMessage) exportJob.errorMessage = errorMessage;
    if (status === ExportStatus.COMPLETED) {
      exportJob.completedAt = new Date();
    }

    return this.exportRepository.save(exportJob);
  }

  /**
   * Get pending export jobs
   */
  async getPendingExportJobs(limit: number = 10): Promise<ExportJob[]> {
    return this.exportRepository.find({
      where: { status: ExportStatus.PENDING },
      take: limit,
      order: { createdAt: 'ASC' },
    });
  }

  /**
   * Retry failed export job
   */
  async retryExportJob(id: number): Promise<ExportJob> {
    const exportJob = await this.getExportJob(id);

    if (exportJob.retryCount >= 3) {
      throw new BadRequestException('重试次数已达上限');
    }

    exportJob.status = ExportStatus.PENDING;
    exportJob.retryCount += 1;
    exportJob.errorMessage = null;

    return this.exportRepository.save(exportJob);
  }

  /**
   * Delete export job
   */
  async deleteExportJob(id: number): Promise<void> {
    const exportJob = await this.getExportJob(id);
    await this.exportRepository.remove(exportJob);
  }

  /**
   * Get export statistics
   */
  async getExportStatistics(): Promise<any> {
    const stats = await this.exportRepository
      .createQueryBuilder('export')
      .select('export.status', 'status')
      .addSelect('COUNT(*)', 'count')
      .groupBy('export.status')
      .getRawMany();

    return stats;
  }
}

