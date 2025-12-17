/**
 * Analytics Service
 * Computes statistics, insights, trends
 * Stores in MongoDB, caches in Redis
 * Charset: UTF-8mb4
 */

import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Analytics, AnalyticsDocument } from './analytics.schema';

export interface AnalyticsQuery {
  questionnaireId: number;
  metricType?: string;
}

@Injectable()
export class AnalyticsService {
  constructor(
    @InjectModel(Analytics.name)
    private readonly analyticsModel: Model<AnalyticsDocument>,
  ) {}

  /**
   * Compute analytics for questionnaire
   */
  async computeAnalytics(questionnaireId: number): Promise<AnalyticsDocument> {
    const analytics = new this.analyticsModel({
      questionnaireId,
      metricType: 'response_rate',
      totalResponses: 0,
      completedResponses: 0,
      responseRate: 0,
      avgCompletionTime: 0,
      minCompletionTime: 0,
      maxCompletionTime: 0,
      demographics: {},
      questionStats: {},
      computedAt: new Date(),
    });

    return analytics.save();
  }

  /**
   * Get analytics by questionnaire
   */
  async getAnalytics(questionnaireId: number): Promise<AnalyticsDocument[]> {
    const analytics = await this.analyticsModel
      .find({ questionnaireId })
      .sort({ computedAt: -1 })
      .exec();

    if (!analytics || analytics.length === 0) {
      throw new NotFoundException('分析数据未找到');
    }

    return analytics;
  }

  /**
   * Get specific metric
   */
  async getMetric(questionnaireId: number, metricType: string): Promise<AnalyticsDocument> {
    const metric = await this.analyticsModel.findOne({
      questionnaireId,
      metricType,
    });

    if (!metric) {
      throw new NotFoundException('指标未找到');
    }

    return metric;
  }

  /**
   * Update analytics
   */
  async updateAnalytics(
    questionnaireId: number,
    metricType: string,
    data: Partial<Analytics>,
  ): Promise<AnalyticsDocument> {
    const analytics = await this.analyticsModel.findOneAndUpdate(
      { questionnaireId, metricType },
      { ...data, updatedAt: new Date() },
      { new: true },
    );

    if (!analytics) {
      throw new NotFoundException('分析数据未找到');
    }

    return analytics;
  }

  /**
   * Get trending questionnaires
   */
  async getTrendingQuestionnaires(limit: number = 10): Promise<any[]> {
    return this.analyticsModel
      .aggregate([
        {
          $group: {
            _id: '$questionnaireId',
            totalResponses: { $sum: '$totalResponses' },
            avgResponseRate: { $avg: '$responseRate' },
          },
        },
        { $sort: { totalResponses: -1 } },
        { $limit: limit },
      ])
      .exec();
  }

  /**
   * Get completion time statistics
   */
  async getCompletionTimeStats(questionnaireId: number): Promise<any> {
    const stats = await this.analyticsModel.findOne({
      questionnaireId,
      metricType: 'completion_time',
    });

    if (!stats) {
      throw new NotFoundException('完成时间统计未找到');
    }

    return {
      average: stats.avgCompletionTime,
      minimum: stats.minCompletionTime,
      maximum: stats.maxCompletionTime,
    };
  }

  /**
   * Get response rate
   */
  async getResponseRate(questionnaireId: number): Promise<number> {
    const analytics = await this.analyticsModel.findOne({
      questionnaireId,
      metricType: 'response_rate',
    });

    if (!analytics) {
      throw new NotFoundException('响应率未找到');
    }

    return analytics.responseRate;
  }

  /**
   * Delete analytics
   */
  async deleteAnalytics(questionnaireId: number): Promise<void> {
    await this.analyticsModel.deleteMany({ questionnaireId });
  }
}

