/**
 * Response Schema for MongoDB
 * Flexible schema for varied question types
 * Charset: UTF-8mb4 (UTF-8 native in MongoDB)
 */

import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types, Schema as MongooseSchema } from 'mongoose';

export type ResponseDocument = Response & Document;

export interface Answer {
  questionId: string;
  questionText: string;
  answerType: 'text' | 'choice' | 'matrix' | 'ranking' | 'file';
  answerValue: string | string[] | Record<string, any>;
  answerTime?: number; // Time spent on this question in seconds
}

@Schema({
  collection: 'responses',
  timestamps: true,
  strict: true,
})
export class Response {
  @Prop({
    type: Types.ObjectId,
    auto: true,
  })
  _id: Types.ObjectId;

  @Prop({
    type: Number,
    required: true,
    index: true,
  })
  questionnaireId: number;

  @Prop({
    type: Number,
    index: true,
  })
  respondentId: number;

  @Prop({
    type: String,
    maxlength: 45,
  })
  ipAddress: string;

  @Prop({
    type: String,
    maxlength: 500,
  })
  userAgent: string;

  @Prop({
    type: [
      {
        questionId: String,
        questionText: String,
        answerType: String,
        answerValue: MongooseSchema.Types.Mixed,
        answerTime: Number,
      },
    ],
    required: true,
  })
  answers: Answer[];

  @Prop({
    type: Number,
    default: 0,
  })
  completionTimeSeconds: number;

  @Prop({
    type: String,
    enum: ['completed', 'partial', 'abandoned'],
    default: 'completed',
  })
  status: string;

  @Prop({
    type: Date,
    default: () => new Date(),
    index: true,
  })
  submittedAt: Date;

  @Prop({
    type: Date,
    default: () => new Date(),
  })
  createdAt: Date;

  @Prop({
    type: Date,
    default: () => new Date(),
  })
  updatedAt: Date;

  @Prop({
    type: Object,
    default: {},
  })
  metadata: Record<string, any>;
}

export const ResponseSchema = SchemaFactory.createForClass(Response);

// Create indexes for performance
ResponseSchema.index({ questionnaireId: 1, submittedAt: -1 });
ResponseSchema.index({ respondentId: 1 });
ResponseSchema.index({ submittedAt: 1 });
ResponseSchema.index({ 'answers.questionId': 1 });

// TTL index for temporary responses (optional)
ResponseSchema.index({ createdAt: 1 }, { expireAfterSeconds: 7776000 }); // 90 days

