/**
 * Notification Controller
 * REST endpoints for notification management
 * Charset: UTF-8mb4
 */

import {
  Controller,
  Get,
  Post,
  Body,
  Param,
  Query,
  HttpCode,
  HttpStatus,
} from '@nestjs/common';
import { NotificationService, SendNotificationDto } from './notification.service';
import { NotificationLog, NotificationTemplate } from './notification.entity';

@Controller('notifications')
export class NotificationController {
  constructor(private readonly notificationService: NotificationService) {}

  /**
   * Create notification template
   * POST /notifications/templates
   */
  @Post('templates')
  @HttpCode(HttpStatus.CREATED)
  async createTemplate(
    @Body() body: { name: string; subject?: string; body: string; type: string },
  ): Promise<NotificationTemplate> {
    return this.notificationService.createTemplate(body.name, body.body, body.type as any, body.subject);
  }

  /**
   * Send notification
   * POST /notifications/send
   */
  @Post('send')
  @HttpCode(HttpStatus.CREATED)
  async sendNotification(@Body() sendDto: SendNotificationDto): Promise<NotificationLog> {
    return this.notificationService.sendNotification(sendDto);
  }

  /**
   * Get notification logs for user
   * GET /notifications/user/:userId?page=1&limit=10
   */
  @Get('user/:userId')
  async getNotificationLogs(
    @Param('userId') userId: number,
    @Query('page') page: number = 1,
    @Query('limit') limit: number = 10,
  ): Promise<{ data: NotificationLog[]; total: number }> {
    return this.notificationService.getNotificationLogs(userId, page, limit);
  }

  /**
   * Get pending notifications
   * GET /notifications/pending?limit=10
   */
  @Get('pending/list')
  async getPendingNotifications(@Query('limit') limit: number = 10): Promise<NotificationLog[]> {
    return this.notificationService.getPendingNotifications(limit);
  }

  /**
   * Get notification statistics
   * GET /notifications/stats
   */
  @Get('stats/summary')
  async getNotificationStatistics(): Promise<any> {
    return this.notificationService.getNotificationStatistics();
  }

  /**
   * Mark notification as sent
   * POST /notifications/:id/mark-sent
   */
  @Post(':id/mark-sent')
  @HttpCode(HttpStatus.OK)
  async markAsSent(@Param('id') id: number): Promise<NotificationLog> {
    return this.notificationService.markAsSent(id);
  }

  /**
   * Mark notification as failed
   * POST /notifications/:id/mark-failed
   */
  @Post(':id/mark-failed')
  @HttpCode(HttpStatus.OK)
  async markAsFailed(
    @Param('id') id: number,
    @Body() body: { errorMessage: string },
  ): Promise<NotificationLog> {
    return this.notificationService.markAsFailed(id, body.errorMessage);
  }
}

