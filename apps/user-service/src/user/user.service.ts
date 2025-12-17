/**
 * User Service
 * Handles user authentication, profiles, roles, permissions
 * Charset: UTF-8mb4
 */

import { Injectable, BadRequestException, NotFoundException, ConflictException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import * as bcrypt from 'bcryptjs';
import { User } from './user.entity';
import { CreateUserDto, UpdateUserDto, UserResponseDto, UserStatus } from '@oqs/dto';

@Injectable()
export class UserService {
  constructor(
    @InjectRepository(User)
    private readonly userRepository: Repository<User>,
  ) {}

  /**
   * Create a new user
   * Validates input, hashes password, stores in MySQL with utf8mb4
   */
  async createUser(createUserDto: CreateUserDto): Promise<UserResponseDto> {
    // Check if user already exists
    const existingUser = await this.userRepository.findOne({
      where: [
        { email: createUserDto.email },
        { username: createUserDto.username },
      ],
    });

    if (existingUser) {
      throw new ConflictException('用户已存在');
    }

    // Hash password
    const passwordHash = await bcrypt.hash(createUserDto.password, 10);

    // Create user entity
    const user = this.userRepository.create({
      ...createUserDto,
      passwordHash,
    });

    // Save to MySQL with utf8mb4 charset
    const savedUser = await this.userRepository.save(user);

    return this.toResponseDto(savedUser);
  }

  /**
   * Get user by ID
   */
  async getUserById(id: number): Promise<UserResponseDto> {
    const user = await this.userRepository.findOne({
      where: { id },
    });

    if (!user) {
      throw new NotFoundException('用户未找到');
    }

    return this.toResponseDto(user);
  }

  /**
   * Get user by email
   */
  async getUserByEmail(email: string): Promise<User> {
    const user = await this.userRepository.findOne({
      where: { email },
    });

    if (!user) {
      throw new NotFoundException('用户未找到');
    }

    return user;
  }

  /**
   * Get user by username
   */
  async getUserByUsername(username: string): Promise<User> {
    const user = await this.userRepository.findOne({
      where: { username },
    });

    if (!user) {
      throw new NotFoundException('用户未找到');
    }

    return user;
  }

  /**
   * Update user
   */
  async updateUser(id: number, updateUserDto: UpdateUserDto): Promise<UserResponseDto> {
    const user = await this.userRepository.findOne({
      where: { id },
    });

    if (!user) {
      throw new NotFoundException('用户未找到');
    }

    // Update fields
    Object.assign(user, updateUserDto);

    const updatedUser = await this.userRepository.save(user);

    return this.toResponseDto(updatedUser);
  }

  /**
   * Verify password
   */
  async verifyPassword(user: User, password: string): Promise<boolean> {
    return bcrypt.compare(password, user.passwordHash);
  }

  /**
   * Change password
   */
  async changePassword(id: number, oldPassword: string, newPassword: string): Promise<void> {
    const user = await this.userRepository.findOne({
      where: { id },
    });

    if (!user) {
      throw new NotFoundException('用户未找到');
    }

    // Verify old password
    const isPasswordValid = await this.verifyPassword(user, oldPassword);
    if (!isPasswordValid) {
      throw new BadRequestException('旧密码不正确');
    }

    // Hash new password
    user.passwordHash = await bcrypt.hash(newPassword, 10);

    await this.userRepository.save(user);
  }

  /**
   * Get all users (paginated)
   */
  async getAllUsers(page: number = 1, limit: number = 10): Promise<{ data: UserResponseDto[]; total: number }> {
    const pageNum = Number(page) || 1;
    const limitNum = Number(limit) || 10;

    const [users, total] = await this.userRepository.findAndCount({
      skip: (pageNum - 1) * limitNum,
      take: limitNum,
      order: { createdAt: 'DESC' },
    });

    return {
      data: users.map((user) => this.toResponseDto(user)),
      total,
    };
  }

  /**
   * Convert User entity to response DTO
   */
  private toResponseDto(user: User): UserResponseDto {
    return {
      id: user.id,
      username: user.username,
      email: user.email,
      fullName: user.fullName,
      avatarUrl: user.avatarUrl,
      department: user.department,
      status: user.status,
      role: user.role,
      createdAt: user.createdAt,
      updatedAt: user.updatedAt,
    };
  }
}

