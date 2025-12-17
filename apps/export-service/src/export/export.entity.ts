/**
 * Export Job Entity
 * Tracks export requests and status
 * Charset: UTF-8mb4
 */

import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  Index,
} from 'typeorm';

export enum ExportFormat {
  EXCEL = 'excel',
  PDF = 'pdf',
  JSON = 'json',
  CSV = 'csv',
}

export enum ExportStatus {
  PENDING = 'pending',
  PROCESSING = 'processing',
  COMPLETED = 'completed',
  FAILED = 'failed',
}

@Entity('export_jobs')
@Index('idx_status', ['status'])
@Index('idx_created', ['createdAt'])
@Index('idx_questionnaire', ['questionnaireId'])
export class ExportJob {
  @PrimaryGeneratedColumn('increment', { type: 'bigint' })
  id!: number;

  @Column({ type: 'bigint' })
  questionnaireId!: number;

  @Column({ type: 'bigint' })
  requesterId!: number;

  @Column({ type: 'enum', enum: ExportFormat })
  format!: ExportFormat;

  @Column({ type: 'enum', enum: ExportStatus, default: ExportStatus.PENDING })
  status!: ExportStatus;

  @Column({ type: 'varchar', length: 1000, nullable: true })
  filePath!: string;

  @Column({ type: 'bigint', nullable: true })
  fileSize!: number;

  @Column({ type: 'longtext', nullable: true })
  errorMessage!: string;

  @Column({ type: 'int', default: 0 })
  retryCount!: number;

  @CreateDateColumn()
  createdAt!: Date;

  @UpdateDateColumn()
  updatedAt!: Date;

  @Column({ type: 'timestamp', nullable: true })
  completedAt!: Date;

  @Column({ type: 'json', nullable: true })
  metadata!: Record<string, any>;
}

