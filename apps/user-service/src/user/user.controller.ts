/**
 * User Controller
 * REST endpoints for user management
 * Charset: UTF-8mb4
 */

import {
  Controller,
  Get,
  Post,
  Put,
  Body,
  Param,
  Query,
  HttpCode,
  HttpStatus,
} from '@nestjs/common';
import { UserService } from './user.service';
import { CreateUserDto, UpdateUserDto, UserResponseDto } from '@oqs/dto';

@Controller('users')
export class UserController {
  constructor(private readonly userService: UserService) {}

  /**
   * Create a new user
   * POST /users
   */
  @Post()
  @HttpCode(HttpStatus.CREATED)
  async createUser(@Body() createUserDto: CreateUserDto): Promise<UserResponseDto> {
    return this.userService.createUser(createUserDto);
  }

  /**
   * Get user by ID
   * GET /users/:id
   */
  @Get(':id')
  async getUserById(@Param('id') id: number): Promise<UserResponseDto> {
    return this.userService.getUserById(id);
  }

  /**
   * Get all users (paginated)
   * GET /users?page=1&limit=10
   */
  @Get()
  async getAllUsers(
    @Query('page') page: number = 1,
    @Query('limit') limit: number = 10,
  ): Promise<{ data: UserResponseDto[]; total: number }> {
    return this.userService.getAllUsers(page, limit);
  }

  /**
   * Update user
   * PUT /users/:id
   */
  @Put(':id')
  async updateUser(
    @Param('id') id: number,
    @Body() updateUserDto: UpdateUserDto,
  ): Promise<UserResponseDto> {
    return this.userService.updateUser(id, updateUserDto);
  }

  /**
   * Change password
   * POST /users/:id/change-password
   */
  @Post(':id/change-password')
  @HttpCode(HttpStatus.OK)
  async changePassword(
    @Param('id') id: number,
    @Body() body: { oldPassword: string; newPassword: string },
  ): Promise<{ message: string }> {
    await this.userService.changePassword(id, body.oldPassword, body.newPassword);
    return { message: '密码已更改' };
  }
}

