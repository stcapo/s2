/**
 * Analytics Schema for MongoDB
 * Stores aggregated analytics data
 */

import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';

export type AnalyticsDocument = Analytics & Document;

@Schema({
  collection: 'analytics',
  timestamps: true,
})
export class Analytics {
  @Prop({ type: Types.ObjectId, auto: true })
  _id!: Types.ObjectId;

  @Prop({ type: Number, required: true, index: true })
  questionnaireId!: number;

  @Prop({ type: String, required: true })
  metricType!: string;

  @Prop({ type: Date, index: true })
  date!: Date;

  @Prop({ type: Number, default: 0 })
  totalResponses!: number;

  @Prop({ type: Number, default: 0 })
  completedResponses!: number;

  @Prop({ type: Number, default: 0 })
  partialResponses!: number;

  @Prop({ type: Number, default: 0 })
  abandonedResponses!: number;

  @Prop({ type: Number, default: 0 })
  responseRate!: number;

  @Prop({ type: Number, default: 0 })
  avgCompletionTime!: number;

  @Prop({ type: Number, default: 0 })
  minCompletionTime!: number;

  @Prop({ type: Number, default: 0 })
  maxCompletionTime!: number;

  @Prop({ type: Object, default: {} })
  demographics!: Record<string, any>;

  @Prop({ type: Object, default: {} })
  questionStats!: Record<string, any>;

  @Prop({ type: Object, default: {} })
  metadata!: Record<string, any>;

  @Prop({ type: Date, default: () => new Date() })
  computedAt!: Date;

  @Prop({ type: Date, default: () => new Date() })
  createdAt!: Date;

  @Prop({ type: Date, default: () => new Date() })
  updatedAt!: Date;
}

export const AnalyticsSchema = SchemaFactory.createForClass(Analytics);

// Create indexes
AnalyticsSchema.index({ questionnaireId: 1, date: -1 });
AnalyticsSchema.index({ metricType: 1 });

