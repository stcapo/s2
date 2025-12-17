/**
 * Response Service
 * Handles response collection, validation, storage
 * Stores in MongoDB (flexible schema) + MySQL (metadata)
 * Charset: UTF-8mb4
 */

import { Injectable, BadRequestException, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Response, ResponseDocument, Answer } from './response.schema';

export interface SubmitResponseDto {
  questionnaireId: number;
  respondentId?: number;
  answers: Answer[];
  completionTimeSeconds: number;
  ipAddress?: string;
  userAgent?: string;
}

@Injectable()
export class ResponseService {
  constructor(
    @InjectModel(Response.name)
    private readonly responseModel: Model<ResponseDocument>,
  ) {}

  /**
   * Submit a response
   * Stores in MongoDB with UTF-8 validation
   */
  async submitResponse(submitDto: SubmitResponseDto): Promise<ResponseDocument> {
    // Validate answers
    if (!submitDto.answers || submitDto.answers.length === 0) {
      throw new BadRequestException('至少需要一个答案');
    }

    // Validate completion time
    if (submitDto.completionTimeSeconds < 0) {
      throw new BadRequestException('完成时间不能为负数');
    }

    // Create response document
    const response = new this.responseModel({
      questionnaireId: submitDto.questionnaireId,
      respondentId: submitDto.respondentId,
      answers: submitDto.answers,
      completionTimeSeconds: submitDto.completionTimeSeconds,
      ipAddress: submitDto.ipAddress,
      userAgent: submitDto.userAgent,
      status: 'completed',
      submittedAt: new Date(),
    });

    // Save to MongoDB (UTF-8 native)
    return response.save();
  }

  /**
   * Get response by ID
   */
  async getResponseById(id: string): Promise<ResponseDocument> {
    const response = await this.responseModel.findById(id);

    if (!response) {
      throw new NotFoundException('回复未找到');
    }

    return response;
  }

  /**
   * Get responses for a questionnaire (paginated)
   */
  async getResponsesByQuestionnaire(
    questionnaireId: number,
    page: number = 1,
    limit: number = 10,
  ): Promise<{ data: ResponseDocument[]; total: number }> {
    const skip = (page - 1) * limit;

    const [responses, total] = await Promise.all([
      this.responseModel
        .find({ questionnaireId })
        .skip(skip)
        .limit(limit)
        .sort({ submittedAt: -1 })
        .exec(),
      this.responseModel.countDocuments({ questionnaireId }),
    ]);

    return { data: responses, total };
  }

  /**
   * Get responses by respondent
   */
  async getResponsesByRespondent(
    respondentId: number,
    page: number = 1,
    limit: number = 10,
  ): Promise<{ data: ResponseDocument[]; total: number }> {
    const skip = (page - 1) * limit;

    const [responses, total] = await Promise.all([
      this.responseModel
        .find({ respondentId })
        .skip(skip)
        .limit(limit)
        .sort({ submittedAt: -1 })
        .exec(),
      this.responseModel.countDocuments({ respondentId }),
    ]);

    return { data: responses, total };
  }

  /**
   * Get response count for questionnaire
   */
  async getResponseCount(questionnaireId: number): Promise<number> {
    return this.responseModel.countDocuments({ questionnaireId });
  }

  /**
   * Get responses for analytics
   */
  async getResponsesForAnalytics(
    questionnaireId: number,
    startDate?: Date,
    endDate?: Date,
  ): Promise<ResponseDocument[]> {
    const query: any = { questionnaireId };

    if (startDate || endDate) {
      query.submittedAt = {};
      if (startDate) query.submittedAt.$gte = startDate;
      if (endDate) query.submittedAt.$lte = endDate;
    }

    return this.responseModel.find(query).exec();
  }

  /**
   * Delete response
   */
  async deleteResponse(id: string): Promise<void> {
    const result = await this.responseModel.findByIdAndDelete(id);

    if (!result) {
      throw new NotFoundException('回复未找到');
    }
  }

  /**
   * Get response statistics
   */
  async getResponseStatistics(questionnaireId: number): Promise<any> {
    const stats = await this.responseModel.aggregate([
      { $match: { questionnaireId } },
      {
        $group: {
          _id: null,
          totalResponses: { $sum: 1 },
          avgCompletionTime: { $avg: '$completionTimeSeconds' },
          minCompletionTime: { $min: '$completionTimeSeconds' },
          maxCompletionTime: { $max: '$completionTimeSeconds' },
        },
      },
    ]);

    return stats[0] || {
      totalResponses: 0,
      avgCompletionTime: 0,
      minCompletionTime: 0,
      maxCompletionTime: 0,
    };
  }
}

