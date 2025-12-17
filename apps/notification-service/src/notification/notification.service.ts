/**
 * Notification Service
 * Handles email, SMS, in-app notifications
 * Charset: UTF-8mb4
 */

import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { NotificationTemplate, NotificationLog, NotificationType, NotificationStatus } from './notification.entity';

export interface SendNotificationDto {
  userId: number;
  recipient: string;
  type: NotificationType;
  templateName: string;
  variables?: Record<string, any>;
}

@Injectable()
export class NotificationService {
  constructor(
    @InjectRepository(NotificationTemplate)
    private readonly templateRepository: Repository<NotificationTemplate>,
    @InjectRepository(NotificationLog)
    private readonly logRepository: Repository<NotificationLog>,
  ) {}

  /**
   * Create notification template
   */
  async createTemplate(
    name: string,
    body: string,
    type: NotificationType,
    subject?: string,
  ): Promise<NotificationTemplate> {
    const template = this.templateRepository.create({
      name,
      body,
      type,
      subject,
    });

    return this.templateRepository.save(template);
  }

  /**
   * Get template by name
   */
  async getTemplate(name: string): Promise<NotificationTemplate> {
    const template = await this.templateRepository.findOne({
      where: { name },
    });

    if (!template) {
      throw new NotFoundException('通知模板未找到');
    }

    return template;
  }

  /**
   * Send notification
   */
  async sendNotification(sendDto: SendNotificationDto): Promise<NotificationLog> {
    // Get template
    const template = await this.getTemplate(sendDto.templateName);

    // Render template with variables
    let content = template.body;
    let subject = template.subject || '';

    if (sendDto.variables) {
      Object.entries(sendDto.variables).forEach(([key, value]) => {
        content = content.replace(`{{${key}}}`, String(value));
        subject = subject.replace(`{{${key}}}`, String(value));
      });
    }

    // Create log entry
    const log = this.logRepository.create({
      userId: sendDto.userId,
      recipient: sendDto.recipient,
      type: sendDto.type,
      subject,
      content,
      status: NotificationStatus.PENDING,
    });

    return this.logRepository.save(log);
  }

  /**
   * Get notification logs for user
   */
  async getNotificationLogs(
    userId: number,
    page: number = 1,
    limit: number = 10,
  ): Promise<{ data: NotificationLog[]; total: number }> {
    const [logs, total] = await this.logRepository.findAndCount({
      where: { userId },
      skip: (page - 1) * limit,
      take: limit,
      order: { createdAt: 'DESC' },
    });

    return { data: logs, total };
  }

  /**
   * Mark notification as sent
   */
  async markAsSent(id: number): Promise<NotificationLog> {
    const log = await this.logRepository.findOne({
      where: { id },
    });

    if (!log) {
      throw new NotFoundException('通知日志未找到');
    }

    log.status = NotificationStatus.SENT;
    log.sentAt = new Date();

    return this.logRepository.save(log);
  }

  /**
   * Mark notification as failed
   */
  async markAsFailed(id: number, errorMessage: string): Promise<NotificationLog> {
    const log = await this.logRepository.findOne({
      where: { id },
    });

    if (!log) {
      throw new NotFoundException('通知日志未找到');
    }

    log.status = NotificationStatus.FAILED;
    log.errorMessage = errorMessage;

    return this.logRepository.save(log);
  }

  /**
   * Get pending notifications
   */
  async getPendingNotifications(limit: number = 10): Promise<NotificationLog[]> {
    return this.logRepository.find({
      where: { status: NotificationStatus.PENDING },
      take: limit,
      order: { createdAt: 'ASC' },
    });
  }

  /**
   * Get notification statistics
   */
  async getNotificationStatistics(): Promise<any> {
    const stats = await this.logRepository
      .createQueryBuilder('notification')
      .select('notification.status', 'status')
      .addSelect('COUNT(*)', 'count')
      .groupBy('notification.status')
      .getRawMany();

    return stats;
  }
}

