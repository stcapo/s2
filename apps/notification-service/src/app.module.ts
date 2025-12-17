/**
 * Notification Service Application Module
 * Charset: UTF-8mb4
 */

import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { getMySQLConfig } from '@oqs/database';
import { NotificationTemplate, NotificationLog } from './notification/notification.entity';
import { NotificationService } from './notification/notification.service';
import { NotificationController } from './notification/notification.controller';
import { HealthController } from './health.controller';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: '.env',
    }),
    TypeOrmModule.forRoot(getMySQLConfig()),
    TypeOrmModule.forFeature([NotificationTemplate, NotificationLog]),
  ],
  controllers: [NotificationController, HealthController],
  providers: [NotificationService],
  exports: [NotificationService],
})
export class AppModule {}

