/**
 * User Entity
 * Charset: UTF-8mb4
 */

import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  Index,
  ManyToMany,
  JoinTable,
} from 'typeorm';
import { UserStatus, UserRole } from '@oqs/dto';

@Entity('users')
@Index('idx_email', ['email'], { unique: true })
@Index('idx_username', ['username'], { unique: true })
@Index('idx_status', ['status'])
export class User {
  @PrimaryGeneratedColumn('increment', { type: 'bigint' })
  id!: number;

  @Column({
    type: 'varchar',
    length: 255,
    unique: true,
  })
  username!: string;

  @Column({
    type: 'varchar',
    length: 255,
    unique: true,
  })
  email!: string;

  @Column({
    type: 'varchar',
    length: 255,
  })
  passwordHash!: string;

  @Column({
    type: 'varchar',
    length: 255,
    nullable: true,
  })
  fullName!: string;

  @Column({
    type: 'varchar',
    length: 500,
    nullable: true,
  })
  avatarUrl!: string;

  @Column({
    type: 'varchar',
    length: 100,
    nullable: true,
  })
  department!: string;

  @Column({
    type: 'enum',
    enum: UserStatus,
    default: UserStatus.ACTIVE,
  })
  status!: UserStatus;

  @Column({
    type: 'enum',
    enum: UserRole,
    default: UserRole.RESPONDENT,
  })
  role!: UserRole;

  @CreateDateColumn()
  createdAt!: Date;

  @UpdateDateColumn()
  updatedAt!: Date;

  @Column({
    
    nullable: true,
  })
  lastLoginAt!: Date;

  @Column({
    type: 'boolean',
    default: false,
  })
  emailVerified!: boolean;

  @Column({
    
    nullable: true,
  })
  emailVerifiedAt!: Date;
}

