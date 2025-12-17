/**
 * Export Controller
 * REST endpoints for export management
 * Charset: UTF-8mb4
 */

import {
  Controller,
  Get,
  Post,
  Delete,
  Body,
  Param,
  Query,
  HttpCode,
  HttpStatus,
} from '@nestjs/common';
import { ExportService, CreateExportDto } from './export.service';
import { ExportJob } from './export.entity';

@Controller('exports')
export class ExportController {
  constructor(private readonly exportService: ExportService) {}

  /**
   * Create export job
   * POST /exports
   */
  @Post()
  @HttpCode(HttpStatus.CREATED)
  async createExportJob(@Body() createDto: CreateExportDto): Promise<ExportJob> {
    return this.exportService.createExportJob(createDto);
  }

  /**
   * Get export job by ID
   * GET /exports/:id
   */
  @Get(':id')
  async getExportJob(@Param('id') id: number): Promise<ExportJob> {
    return this.exportService.getExportJob(id);
  }

  /**
   * Get export jobs for questionnaire
   * GET /exports/questionnaire/:questionnaireId?page=1&limit=10
   */
  @Get('questionnaire/:questionnaireId')
  async getExportJobsByQuestionnaire(
    @Param('questionnaireId') questionnaireId: number,
    @Query('page') page: number = 1,
    @Query('limit') limit: number = 10,
  ): Promise<{ data: ExportJob[]; total: number }> {
    return this.exportService.getExportJobsByQuestionnaire(questionnaireId, page, limit);
  }

  /**
   * Get pending export jobs
   * GET /exports/pending?limit=10
   */
  @Get('pending/list')
  async getPendingExportJobs(@Query('limit') limit: number = 10): Promise<ExportJob[]> {
    return this.exportService.getPendingExportJobs(limit);
  }

  /**
   * Get export statistics
   * GET /exports/stats
   */
  @Get('stats/summary')
  async getExportStatistics(): Promise<any> {
    return this.exportService.getExportStatistics();
  }

  /**
   * Retry export job
   * POST /exports/:id/retry
   */
  @Post(':id/retry')
  @HttpCode(HttpStatus.OK)
  async retryExportJob(@Param('id') id: number): Promise<ExportJob> {
    return this.exportService.retryExportJob(id);
  }

  /**
   * Delete export job
   * DELETE /exports/:id
   */
  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  async deleteExportJob(@Param('id') id: number): Promise<void> {
    return this.exportService.deleteExportJob(id);
  }
}

