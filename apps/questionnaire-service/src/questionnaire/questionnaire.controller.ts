/**
 * Questionnaire Controller
 * REST endpoints for questionnaire management
 * Charset: UTF-8mb4
 */

import {
  Controller,
  Get,
  Post,
  Put,
  Delete,
  Body,
  Param,
  Query,
  HttpCode,
  HttpStatus,
} from '@nestjs/common';
import { QuestionnaireService, CreateQuestionnaireDto, UpdateQuestionnaireDto } from './questionnaire.service';
import { Questionnaire } from './questionnaire.entity';

@Controller('questionnaires')
export class QuestionnaireController {
  constructor(private readonly questionnaireService: QuestionnaireService) {}

  /**
   * Create a new questionnaire
   * POST /questionnaires
   */
  @Post()
  @HttpCode(HttpStatus.CREATED)
  async createQuestionnaire(@Body() createDto: CreateQuestionnaireDto): Promise<Questionnaire> {
    return this.questionnaireService.createQuestionnaire(createDto);
  }

  /**
   * Get questionnaire by ID
   * GET /questionnaires/:id
   */
  @Get(':id')
  async getQuestionnaire(@Param('id') id: number): Promise<Questionnaire> {
    return this.questionnaireService.getQuestionnaireById(id);
  }

  /**
   * Get all questionnaires (paginated)
   * GET /questionnaires?page=1&limit=10
   */
  @Get()
  async getAllQuestionnaires(
    @Query('page') page: number = 1,
    @Query('limit') limit: number = 10,
  ): Promise<{ data: Questionnaire[]; total: number }> {
    return this.questionnaireService.getAllQuestionnaires(page, limit);
  }

  /**
   * Update questionnaire
   * PUT /questionnaires/:id
   */
  @Put(':id')
  async updateQuestionnaire(
    @Param('id') id: number,
    @Body() updateDto: UpdateQuestionnaireDto,
  ): Promise<Questionnaire> {
    return this.questionnaireService.updateQuestionnaire(id, updateDto);
  }

  /**
   * Publish questionnaire
   * POST /questionnaires/:id/publish
   */
  @Post(':id/publish')
  @HttpCode(HttpStatus.OK)
  async publishQuestionnaire(@Param('id') id: number): Promise<Questionnaire> {
    return this.questionnaireService.publishQuestionnaire(id);
  }

  /**
   * Archive questionnaire
   * POST /questionnaires/:id/archive
   */
  @Post(':id/archive')
  @HttpCode(HttpStatus.OK)
  async archiveQuestionnaire(@Param('id') id: number): Promise<Questionnaire> {
    return this.questionnaireService.archiveQuestionnaire(id);
  }

  /**
   * Delete questionnaire
   * DELETE /questionnaires/:id
   */
  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  async deleteQuestionnaire(@Param('id') id: number): Promise<void> {
    return this.questionnaireService.deleteQuestionnaire(id);
  }
}

