/**
 * File Controller
 * REST endpoints for file management
 * Charset: UTF-8mb4
 */

import {
  Controller,
  Get,
  Post,
  Delete,
  Body,
  Param,
  Query,
  HttpCode,
  HttpStatus,
} from '@nestjs/common';
import { FileService, UploadFileDto } from './file.service';
import { FileMetadata } from './file.entity';

@Controller('files')
export class FileController {
  constructor(private readonly fileService: FileService) {}

  /**
   * Register file upload
   * POST /files/upload
   */
  @Post('upload')
  @HttpCode(HttpStatus.CREATED)
  async registerFileUpload(@Body() uploadDto: UploadFileDto): Promise<FileMetadata> {
    return this.fileService.registerFileUpload(uploadDto);
  }

  /**
   * Get file by ID
   * GET /files/:id
   */
  @Get(':id')
  async getFile(@Param('id') id: number): Promise<FileMetadata> {
    return this.fileService.getFileById(id);
  }

  /**
   * Get files by uploader
   * GET /files/uploader/:uploaderId?page=1&limit=10
   */
  @Get('uploader/:uploaderId')
  async getFilesByUploader(
    @Param('uploaderId') uploaderId: number,
    @Query('page') page: number = 1,
    @Query('limit') limit: number = 10,
  ): Promise<{ data: FileMetadata[]; total: number }> {
    return this.fileService.getFilesByUploader(uploaderId, page, limit);
  }

  /**
   * Get files by questionnaire
   * GET /files/questionnaire/:questionnaireId?page=1&limit=10
   */
  @Get('questionnaire/:questionnaireId')
  async getFilesByQuestionnaire(
    @Param('questionnaireId') questionnaireId: number,
    @Query('page') page: number = 1,
    @Query('limit') limit: number = 10,
  ): Promise<{ data: FileMetadata[]; total: number }> {
    return this.fileService.getFilesByQuestionnaire(questionnaireId, page, limit);
  }

  /**
   * Get file statistics
   * GET /files/stats/summary
   */
  @Get('stats/summary')
  async getFileStatistics(): Promise<any> {
    return this.fileService.getFileStatistics();
  }

  /**
   * Delete file
   * DELETE /files/:id
   */
  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  async deleteFile(@Param('id') id: number): Promise<void> {
    return this.fileService.deleteFile(id);
  }
}

