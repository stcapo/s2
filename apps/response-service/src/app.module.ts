/**
 * Response Service Application Module
 * Charset: UTF-8mb4
 */

import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { MongooseModule } from '@nestjs/mongoose';
import { Response, ResponseSchema } from './response/response.schema';
import { ResponseService } from './response/response.service';
import { ResponseController } from './response/response.controller';
import { HealthController } from './health.controller';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: '.env',
    }),
    MongooseModule.forRoot(process.env.MONGODB_URI || 'mongodb://localhost:27017/oqs_db'),
    MongooseModule.forFeature([
      {
        name: Response.name,
        schema: ResponseSchema,
      },
    ]),
  ],
  controllers: [ResponseController, HealthController],
  providers: [ResponseService],
  exports: [ResponseService],
})
export class AppModule {}

