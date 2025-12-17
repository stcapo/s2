/**
 * User DTOs - Shared across services
 * Charset: UTF-8mb4
 */

import { IsEmail, IsString, MinLength, MaxLength, IsOptional, IsEnum } from 'class-validator';

export enum UserStatus {
  ACTIVE = 'active',
  INACTIVE = 'inactive',
  SUSPENDED = 'suspended',
}

export enum UserRole {
  ADMIN = 'admin',
  RESEARCHER = 'researcher',
  RESPONDENT = 'respondent',
  GUEST = 'guest',
  AUDITOR = 'auditor',
}

/**
 * Create User DTO
 */
export class CreateUserDto {
  @IsString()
  @MinLength(3)
  @MaxLength(50)
  username!: string;

  @IsEmail()
  email!: string;

  @IsString()
  @MinLength(8)
  @MaxLength(100)
  password!: string;

  @IsString()
  @MaxLength(100)
  fullName!: string;

  @IsOptional()
  @IsString()
  @MaxLength(500)
  avatarUrl?: string;

  @IsOptional()
  @IsString()
  @MaxLength(100)
  department?: string;

  @IsOptional()
  @IsEnum(UserRole)
  role?: UserRole;
}

/**
 * Update User DTO
 */
export class UpdateUserDto {
  @IsOptional()
  @IsString()
  @MaxLength(100)
  fullName?: string;

  @IsOptional()
  @IsString()
  @MaxLength(500)
  avatarUrl?: string;

  @IsOptional()
  @IsString()
  @MaxLength(100)
  department?: string;

  @IsOptional()
  @IsEnum(UserStatus)
  status?: UserStatus;
}

/**
 * User Response DTO
 */
export class UserResponseDto {
  id!: number;
  username!: string;
  email!: string;
  fullName!: string;
  avatarUrl?: string;
  department?: string;
  status!: UserStatus;
  role!: UserRole;
  createdAt!: Date;
  updatedAt!: Date;
}

/**
 * Login DTO
 */
export class LoginDto {
  @IsEmail()
  email!: string;

  @IsString()
  password!: string;
}

/**
 * Login Response DTO
 */
export class LoginResponseDto {
  accessToken!: string;
  refreshToken!: string;
  user!: UserResponseDto;
  expiresIn!: number;
}

/**
 * Change Password DTO
 */
export class ChangePasswordDto {
  @IsString()
  oldPassword!: string;

  @IsString()
  @MinLength(8)
  @MaxLength(100)
  newPassword!: string;
}

