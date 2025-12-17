/**
 * Questionnaire Entity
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

export enum QuestionnaireStatus {
  DRAFT = 'draft',
  PUBLISHED = 'published',
  ARCHIVED = 'archived',
}

@Entity('questionnaires')
@Index('idx_creator', ['creatorId'])
@Index('idx_status', ['status'])
@Index('idx_created', ['createdAt'])
export class Questionnaire {
  @PrimaryGeneratedColumn('increment', { type: 'bigint' })
  id!: number;

  @Column({
    type: 'varchar',
    length: 500,
  })
  title!: string;

  @Column({
    type: 'longtext',
    nullable: true,
  })
  description!: string;

  @Column({
    type: 'bigint',
  })
  creatorId!: number;

  @Column({
    type: 'enum',
    enum: QuestionnaireStatus,
    default: QuestionnaireStatus.DRAFT,
  })
  status!: QuestionnaireStatus;

  @Column({
    type: 'int',
    default: 0,
  })
  responseCount!: number;

  @Column({
    type: 'int',
    default: 0,
  })
  viewCount!: number;

  @Column({
    type: 'int',
    default: 1,
  })
  currentVersion!: number;

  @Column({
    type: 'json',
    nullable: true,
  })
  metadata!: Record<string, any>;

  @CreateDateColumn()
  createdAt!: Date;

  @UpdateDateColumn()
  updatedAt!: Date;

  @Column({
    
    nullable: true,
  })
  publishedAt!: Date;

  @Column({
    
    nullable: true,
  })
  archivedAt!: Date;
}

