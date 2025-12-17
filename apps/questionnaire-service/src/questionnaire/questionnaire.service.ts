/**
 * Questionnaire Service
 * Handles questionnaire CRUD, templates, versioning
 * Charset: UTF-8mb4
 */

import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Questionnaire, QuestionnaireStatus } from './questionnaire.entity';

export interface CreateQuestionnaireDto {
  title: string;
  description?: string;
  creatorId: number;
  questions?: any[];
}

export interface UpdateQuestionnaireDto {
  title?: string;
  description?: string;
  questions?: any[];
}

@Injectable()
export class QuestionnaireService {
  constructor(
    @InjectRepository(Questionnaire)
    private readonly questionnaireRepository: Repository<Questionnaire>,
  ) {}

  /**
   * Create a new questionnaire
   */
  async createQuestionnaire(createDto: CreateQuestionnaireDto): Promise<Questionnaire> {
    const questionnaire = this.questionnaireRepository.create({
      title: createDto.title,
      description: createDto.description,
      creatorId: createDto.creatorId,
      status: QuestionnaireStatus.DRAFT,
      metadata: {
        questions: createDto.questions || [],
      },
    });

    return this.questionnaireRepository.save(questionnaire);
  }

  /**
   * Get questionnaire by ID
   */
  async getQuestionnaireById(id: number): Promise<Questionnaire> {
    const questionnaire = await this.questionnaireRepository.findOne({
      where: { id },
    });

    if (!questionnaire) {
      throw new NotFoundException('问卷未找到');
    }

    // Increment view count
    questionnaire.viewCount += 1;
    await this.questionnaireRepository.save(questionnaire);

    return questionnaire;
  }

  /**
   * Get all questionnaires (paginated)
   */
  async getAllQuestionnaires(
    page: number = 1,
    limit: number = 10,
  ): Promise<{ data: Questionnaire[]; total: number }> {
    const pageNum = Number(page) || 1;
    const limitNum = Number(limit) || 10;

    const [questionnaires, total] = await this.questionnaireRepository.findAndCount({
      skip: (pageNum - 1) * limitNum,
      take: limitNum,
      order: { createdAt: 'DESC' },
    });

    return { data: questionnaires, total };
  }

  /**
   * Get questionnaires by creator
   */
  async getQuestionnairesByCreator(
    creatorId: number,
    page: number = 1,
    limit: number = 10,
  ): Promise<{ data: Questionnaire[]; total: number }> {
    const pageNum = Number(page) || 1;
    const limitNum = Number(limit) || 10;

    const [questionnaires, total] = await this.questionnaireRepository.findAndCount({
      where: { creatorId: Number(creatorId) },
      skip: (pageNum - 1) * limitNum,
      take: limitNum,
      order: { createdAt: 'DESC' },
    });

    return { data: questionnaires, total };
  }

  /**
   * Update questionnaire
   */
  async updateQuestionnaire(id: number, updateDto: UpdateQuestionnaireDto): Promise<Questionnaire> {
    const questionnaire = await this.getQuestionnaireById(id);

    if (questionnaire.status !== QuestionnaireStatus.DRAFT) {
      throw new BadRequestException('只能编辑草稿问卷');
    }

    Object.assign(questionnaire, updateDto);

    return this.questionnaireRepository.save(questionnaire);
  }

  /**
   * Publish questionnaire
   */
  async publishQuestionnaire(id: number): Promise<Questionnaire> {
    const questionnaire = await this.getQuestionnaireById(id);

    if (questionnaire.status !== QuestionnaireStatus.DRAFT) {
      throw new BadRequestException('只能发布草稿问卷');
    }

    questionnaire.status = QuestionnaireStatus.PUBLISHED;
    questionnaire.publishedAt = new Date();

    return this.questionnaireRepository.save(questionnaire);
  }

  /**
   * Archive questionnaire
   */
  async archiveQuestionnaire(id: number): Promise<Questionnaire> {
    const questionnaire = await this.getQuestionnaireById(id);

    questionnaire.status = QuestionnaireStatus.ARCHIVED;
    questionnaire.archivedAt = new Date();

    return this.questionnaireRepository.save(questionnaire);
  }

  /**
   * Delete questionnaire
   */
  async deleteQuestionnaire(id: number): Promise<void> {
    const questionnaire = await this.getQuestionnaireById(id);

    if (questionnaire.responseCount > 0) {
      throw new BadRequestException('不能删除已有回复的问卷');
    }

    await this.questionnaireRepository.remove(questionnaire);
  }
}

