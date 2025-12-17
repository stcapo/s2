/**
 * File Service
 * Handles file upload, download, metadata management
 * Charset: UTF-8mb4
 */

import { Injectable, BadRequestException, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { FileMetadata } from './file.entity';
import * as crypto from 'crypto';

export interface UploadFileDto {
  filename: string;
  originalFilename: string;
  mimeType: string;
  fileSize: number;
  uploaderId: number;
  questionnaireId?: number;
  storagePath: string;
}

@Injectable()
export class FileService {
  constructor(
    @InjectRepository(FileMetadata)
    private readonly fileRepository: Repository<FileMetadata>,
  ) {}

  /**
   * Register file upload
   */
  async registerFileUpload(uploadDto: UploadFileDto): Promise<FileMetadata> {
    // Validate file size (max 50MB)
    const MAX_FILE_SIZE = 52428800;
    if (uploadDto.fileSize > MAX_FILE_SIZE) {
      throw new BadRequestException('文件过大');
    }

    // Generate checksum
    const checksum = crypto.randomBytes(32).toString('hex');

    const file = this.fileRepository.create({
      ...uploadDto,
      checksum,
      status: 'active',
    });

    return this.fileRepository.save(file);
  }

  /**
   * Get file by ID
   */
  async getFileById(id: number): Promise<FileMetadata> {
    const file = await this.fileRepository.findOne({
      where: { id },
    });

    if (!file) {
      throw new NotFoundException('文件未找到');
    }

    return file;
  }

  /**
   * Get files by uploader
   */
  async getFilesByUploader(
    uploaderId: number,
    page: number = 1,
    limit: number = 10,
  ): Promise<{ data: FileMetadata[]; total: number }> {
    const [files, total] = await this.fileRepository.findAndCount({
      where: { uploaderId, status: 'active' },
      skip: (page - 1) * limit,
      take: limit,
      order: { uploadedAt: 'DESC' },
    });

    return { data: files, total };
  }

  /**
   * Get files by questionnaire
   */
  async getFilesByQuestionnaire(
    questionnaireId: number,
    page: number = 1,
    limit: number = 10,
  ): Promise<{ data: FileMetadata[]; total: number }> {
    const [files, total] = await this.fileRepository.findAndCount({
      where: { questionnaireId, status: 'active' },
      skip: (page - 1) * limit,
      take: limit,
      order: { uploadedAt: 'DESC' },
    });

    return { data: files, total };
  }

  /**
   * Delete file (soft delete)
   */
  async deleteFile(id: number): Promise<void> {
    const file = await this.getFileById(id);

    file.status = 'deleted';
    file.deletedAt = new Date();

    await this.fileRepository.save(file);
  }

  /**
   * Get file statistics
   */
  async getFileStatistics(): Promise<any> {
    const stats = await this.fileRepository
      .createQueryBuilder('file')
      .select('COUNT(*)', 'totalFiles')
      .addSelect('SUM(file.fileSize)', 'totalSize')
      .where('file.status = :status', { status: 'active' })
      .getRawOne();

    return {
      totalFiles: parseInt(stats.totalFiles) || 0,
      totalSize: parseInt(stats.totalSize) || 0,
    };
  }

  /**
   * Get files by MIME type
   */
  async getFilesByMimeType(
    mimeType: string,
    page: number = 1,
    limit: number = 10,
  ): Promise<{ data: FileMetadata[]; total: number }> {
    const [files, total] = await this.fileRepository.findAndCount({
      where: { mimeType, status: 'active' },
      skip: (page - 1) * limit,
      take: limit,
      order: { uploadedAt: 'DESC' },
    });

    return { data: files, total };
  }
}

