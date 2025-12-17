/**
 * File Service Application Module
 * Charset: UTF-8mb4
 */

import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { getMySQLConfig } from '@oqs/database';
import { FileMetadata } from './file/file.entity';
import { FileService } from './file/file.service';
import { FileController } from './file/file.controller';
import { HealthController } from './health.controller';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: '.env',
    }),
    TypeOrmModule.forRoot(getMySQLConfig()),
    TypeOrmModule.forFeature([FileMetadata]),
  ],
  controllers: [FileController, HealthController],
  providers: [FileService],
  exports: [FileService],
})
export class AppModule {}

