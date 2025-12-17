/**
 * Response Factory - Generate realistic response data
 * Charset: UTF-8mb4
 */

import { faker } from '@faker-js/faker/locale/zh_CN';

export interface ResponseFactoryOptions {
  questionnaireId?: number;
  respondentId?: number;
  answers?: any[];
  completionTimeSeconds?: number;
}

export class ResponseFactory {
  private static readonly RESPONSE_SAMPLES = [
    '非常满意',
    '满意',
    '一般',
    '不满意',
    '非常不满意',
  ];

  private static readonly TEXT_RESPONSES = [
    '非常好，服务态度很好',
    '基本满足需求，但还有改进空间',
    '需要进一步改进',
    '很好，推荐给朋友',
    '一般般，没什么特别的',
    '不太满意，希望能改进',
    '很棒，超出预期',
    '还可以，但有些地方需要改进',
  ];

  /**
   * Create a single response
   */
  static create(options: ResponseFactoryOptions = {}): any {
    const questionnaireId = options.questionnaireId || 1;
    const respondentId = options.respondentId || faker.number.int({ min: 1, max: 500 });
    const answers = options.answers || this.generateAnswers(5);
    const completionTimeSeconds = options.completionTimeSeconds || faker.number.int({ min: 60, max: 600 });

    return {
      questionnaireId,
      respondentId,
      answers,
      completionTimeSeconds,
      ipAddress: faker.internet.ipv4(),
      userAgent: faker.internet.userAgent(),
    };
  }

  /**
   * Create multiple responses
   */
  static createMany(count: number, options: ResponseFactoryOptions = {}): any[] {
    return Array.from({ length: count }, () => this.create(options));
  }

  /**
   * Generate answers
   */
  private static generateAnswers(count: number): any[] {
    return Array.from({ length: count }, (_, i) => ({
      questionId: `q${i + 1}`,
      questionText: `问题${i + 1}`,
      answerType: faker.helpers.arrayElement(['text', 'choice', 'matrix']),
      answerValue: faker.helpers.arrayElement([
        ...this.RESPONSE_SAMPLES,
        ...this.TEXT_RESPONSES,
      ]),
      answerTime: faker.number.int({ min: 10, max: 120 }),
    }));
  }

  /**
   * Create completed response
   */
  static createCompleted(): any {
    return this.create({
      completionTimeSeconds: faker.number.int({ min: 120, max: 600 }),
    });
  }

  /**
   * Create partial response
   */
  static createPartial(): any {
    return this.create({
      answers: this.generateAnswers(2),
      completionTimeSeconds: faker.number.int({ min: 30, max: 120 }),
    });
  }

  /**
   * Create quick response
   */
  static createQuick(): any {
    return this.create({
      completionTimeSeconds: faker.number.int({ min: 10, max: 60 }),
    });
  }
}

