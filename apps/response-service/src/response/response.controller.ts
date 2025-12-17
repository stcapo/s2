/**
 * Response Controller
 * REST endpoints for response management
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
import { ResponseService, SubmitResponseDto } from './response.service';
import { ResponseDocument } from './response.schema';

@Controller('responses')
export class ResponseController {
  constructor(private readonly responseService: ResponseService) {}

  /**
   * Submit a response
   * POST /responses
   */
  @Post()
  @HttpCode(HttpStatus.CREATED)
  async submitResponse(@Body() submitDto: SubmitResponseDto): Promise<ResponseDocument> {
    return this.responseService.submitResponse(submitDto);
  }

  /**
   * Get response by ID
   * GET /responses/:id
   */
  @Get(':id')
  async getResponse(@Param('id') id: string): Promise<ResponseDocument> {
    return this.responseService.getResponseById(id);
  }

  /**
   * Get responses for questionnaire (paginated)
   * GET /responses/questionnaire/:questionnaireId?page=1&limit=10
   */
  @Get('questionnaire/:questionnaireId')
  async getResponsesByQuestionnaire(
    @Param('questionnaireId') questionnaireId: number,
    @Query('page') page: number = 1,
    @Query('limit') limit: number = 10,
  ): Promise<{ data: ResponseDocument[]; total: number }> {
    return this.responseService.getResponsesByQuestionnaire(questionnaireId, page, limit);
  }

  /**
   * Get response count for questionnaire
   * GET /responses/count/:questionnaireId
   */
  @Get('count/:questionnaireId')
  async getResponseCount(@Param('questionnaireId') questionnaireId: number): Promise<{ count: number }> {
    const count = await this.responseService.getResponseCount(questionnaireId);
    return { count };
  }

  /**
   * Get response statistics
   * GET /responses/stats/:questionnaireId
   */
  @Get('stats/:questionnaireId')
  async getResponseStatistics(@Param('questionnaireId') questionnaireId: number): Promise<any> {
    return this.responseService.getResponseStatistics(questionnaireId);
  }

  /**
   * Delete response
   * DELETE /responses/:id
   */
  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  async deleteResponse(@Param('id') id: string): Promise<void> {
    return this.responseService.deleteResponse(id);
  }
}

