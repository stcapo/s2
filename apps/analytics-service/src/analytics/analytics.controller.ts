/**
 * Analytics Controller
 * REST endpoints for analytics
 * Charset: UTF-8mb4
 */

import {
  Controller,
  Get,
  Post,
  Delete,
  Param,
  Query,
  HttpCode,
  HttpStatus,
} from '@nestjs/common';
import { AnalyticsService } from './analytics.service';
import { AnalyticsDocument } from './analytics.schema';

@Controller('analytics')
export class AnalyticsController {
  constructor(private readonly analyticsService: AnalyticsService) {}

  /**
   * Compute analytics for questionnaire
   * POST /analytics/:questionnaireId/compute
   */
  @Post(':questionnaireId/compute')
  @HttpCode(HttpStatus.CREATED)
  async computeAnalytics(@Param('questionnaireId') questionnaireId: number): Promise<AnalyticsDocument> {
    return this.analyticsService.computeAnalytics(questionnaireId);
  }

  /**
   * Get analytics for questionnaire
   * GET /analytics/:questionnaireId
   */
  @Get(':questionnaireId')
  async getAnalytics(@Param('questionnaireId') questionnaireId: number): Promise<AnalyticsDocument[]> {
    return this.analyticsService.getAnalytics(questionnaireId);
  }

  /**
   * Get specific metric
   * GET /analytics/:questionnaireId/metric/:metricType
   */
  @Get(':questionnaireId/metric/:metricType')
  async getMetric(
    @Param('questionnaireId') questionnaireId: number,
    @Param('metricType') metricType: string,
  ): Promise<AnalyticsDocument> {
    return this.analyticsService.getMetric(questionnaireId, metricType);
  }

  /**
   * Get completion time statistics
   * GET /analytics/:questionnaireId/completion-time
   */
  @Get(':questionnaireId/completion-time')
  async getCompletionTimeStats(@Param('questionnaireId') questionnaireId: number): Promise<any> {
    return this.analyticsService.getCompletionTimeStats(questionnaireId);
  }

  /**
   * Get response rate
   * GET /analytics/:questionnaireId/response-rate
   */
  @Get(':questionnaireId/response-rate')
  async getResponseRate(@Param('questionnaireId') questionnaireId: number): Promise<{ rate: number }> {
    const rate = await this.analyticsService.getResponseRate(questionnaireId);
    return { rate };
  }

  /**
   * Get trending questionnaires
   * GET /analytics/trending?limit=10
   */
  @Get('trending/list')
  async getTrendingQuestionnaires(@Query('limit') limit: number = 10): Promise<any[]> {
    return this.analyticsService.getTrendingQuestionnaires(limit);
  }

  /**
   * Delete analytics
   * DELETE /analytics/:questionnaireId
   */
  @Delete(':questionnaireId')
  @HttpCode(HttpStatus.NO_CONTENT)
  async deleteAnalytics(@Param('questionnaireId') questionnaireId: number): Promise<void> {
    return this.analyticsService.deleteAnalytics(questionnaireId);
  }
}

