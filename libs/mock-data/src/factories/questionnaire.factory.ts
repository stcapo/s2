/**
 * Questionnaire Factory - Generate realistic survey data
 * Charset: UTF-8mb4
 */

import { faker } from '@faker-js/faker/locale/zh_CN';

export interface QuestionnaireFactoryOptions {
  title?: string;
  description?: string;
  creatorId?: number;
  questions?: any[];
}

export class QuestionnaireFactory {
  private static readonly SURVEY_TITLES = [
    '员工满意度调查',
    '产品用户体验反馈',
    '在线教学效果评估',
    '医疗服务质量评价',
    '客户服务满意度调查',
    '工作环境评估',
    '薪酬福利满意度',
    '培训课程评价',
    '食堂服务质量调查',
    '办公设施评估',
  ];

  private static readonly SURVEY_DESCRIPTIONS = [
    '感谢您的参与，请根据您的实际情况填写此问卷',
    '您的意见对我们很重要，请认真填写',
    '本问卷采用匿名方式，请放心填写',
    '预计填写时间为5-10分钟',
    '您的反馈将帮助我们改进服务',
  ];

  /**
   * Create a single questionnaire
   */
  static create(options: QuestionnaireFactoryOptions = {}): any {
    const title = options.title || faker.helpers.arrayElement(this.SURVEY_TITLES);
    const description = options.description || faker.helpers.arrayElement(this.SURVEY_DESCRIPTIONS);
    const creatorId = options.creatorId || 1;
    const questions = options.questions || this.generateQuestions(5);

    return {
      title,
      description,
      creatorId,
      questions,
    };
  }

  /**
   * Create multiple questionnaires
   */
  static createMany(count: number, options: QuestionnaireFactoryOptions = {}): any[] {
    return Array.from({ length: count }, () => this.create(options));
  }

  /**
   * Generate questions
   */
  private static generateQuestions(count: number): any[] {
    return Array.from({ length: count }, (_, i) => ({
      id: `q${i + 1}`,
      text: `问题${i + 1}：${faker.lorem.sentence()}`,
      type: faker.helpers.arrayElement(['text', 'choice', 'matrix', 'ranking']),
      required: faker.datatype.boolean(),
      options: ['是', '否', '不确定'],
    }));
  }

  /**
   * Create education survey
   */
  static createEducationSurvey(): any {
    return this.create({
      title: '在线教学效果评估',
      description: '请评价您对本课程的满意度',
    });
  }

  /**
   * Create health survey
   */
  static createHealthSurvey(): any {
    return this.create({
      title: '健康状况调查',
      description: '请如实填写您的健康信息',
    });
  }

  /**
   * Create satisfaction survey
   */
  static createSatisfactionSurvey(): any {
    return this.create({
      title: '服务满意度调查',
      description: '请评价我们的服务质量',
    });
  }
}

