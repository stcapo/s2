/**
 * Export Service Application Module
 * Charset: UTF-8mb4
 */

import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { getMySQLConfig } from '@oqs/database';
import { ExportJob } from './export/export.entity';
import { ExportService } from './export/export.service';
import { ExportController } from './export/export.controller';
import { HealthController } from './health.controller';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: '.env',
    }),
    TypeOrmModule.forRoot(getMySQLConfig()),
    TypeOrmModule.forFeature([ExportJob]),
  ],
  controllers: [ExportController, HealthController],
  providers: [ExportService],
  exports: [ExportService],
})
export class AppModule {}

