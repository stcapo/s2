/**
 * Questionnaire Service Application Module
 * Charset: UTF-8mb4
 */

import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { getMySQLConfig } from '@oqs/database';
import { Questionnaire } from './questionnaire/questionnaire.entity';
import { QuestionnaireService } from './questionnaire/questionnaire.service';
import { QuestionnaireController } from './questionnaire/questionnaire.controller';
import { HealthController } from './health.controller';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: '.env',
    }),
    TypeOrmModule.forRoot(getMySQLConfig()),
    TypeOrmModule.forFeature([Questionnaire]),
  ],
  controllers: [QuestionnaireController, HealthController],
  providers: [QuestionnaireService],
  exports: [QuestionnaireService],
})
export class AppModule {}

