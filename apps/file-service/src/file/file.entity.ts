/**
 * File Entity
 * Tracks file uploads and metadata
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

@Entity('file_metadata')
@Index('idx_uploader', ['uploaderId'])
@Index('idx_questionnaire', ['questionnaireId'])
@Index('idx_created', ['uploadedAt'])
export class FileMetadata {
  @PrimaryGeneratedColumn('increment', { type: 'bigint' })
  id!: number;

  @Column({ type: 'varchar', length: 500 })
  filename!: string;

  @Column({ type: 'varchar', length: 500 })
  originalFilename!: string;

  @Column({ type: 'varchar', length: 100, nullable: true })
  mimeType!: string;

  @Column({ type: 'bigint' })
  fileSize!: number;

  @Column({ type: 'bigint' })
  uploaderId!: number;

  @Column({ type: 'bigint', nullable: true })
  questionnaireId!: number;

  @Column({ type: 'varchar', length: 1000 })
  storagePath!: string;

  @Column({ type: 'varchar', length: 64, nullable: true })
  checksum!: string;

  @Column({ type: 'varchar', length: 50, default: 'active' })
  status!: string;

  @CreateDateColumn()
  uploadedAt!: Date;

  @UpdateDateColumn()
  updatedAt!: Date;

  @Column({ type: 'timestamp', nullable: true })
  deletedAt!: Date;

  @Column({ type: 'json', nullable: true })
  metadata!: Record<string, any>;
}

