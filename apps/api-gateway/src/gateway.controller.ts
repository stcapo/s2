/**
 * API Gateway Controller
 * Main entry point for all requests
 * Charset: UTF-8mb4
 */

import {
  Controller,
  All,
  Req,
  Res,
  Get,
  HttpCode,
  HttpStatus,
} from '@nestjs/common';
import { Request, Response } from 'express';
import { GatewayService } from './gateway.service';

@Controller()
export class GatewayController {
  constructor(private readonly gatewayService: GatewayService) {}

  /**
   * Health check endpoint
   * GET /health and /api/health
   */
  @Get('health')
  @HttpCode(HttpStatus.OK)
  async health(): Promise<any> {
    return {
      status: 'ok',
      timestamp: new Date(),
      services: await this.gatewayService.healthCheck(),
    };
  }

  @Get('api/health')
  @HttpCode(HttpStatus.OK)
  async apiHealth(): Promise<any> {
    return {
      status: 'ok',
      service: 'api-gateway',
      timestamp: new Date().toISOString(),
    };
  }

  /**
   * Service info endpoint
   * GET /info
   */
  @Get('info')
  @HttpCode(HttpStatus.OK)
  async info(): Promise<any> {
    return this.gatewayService.getServiceInfo();
  }

  /**
   * Catch-all route handler
   * Routes all requests to appropriate services
   */
  @All('api/v1/*')
  @HttpCode(HttpStatus.OK)
  async routeRequest(
    @Req() req: Request,
    @Res() res: Response,
  ): Promise<void> {
    try {
      // Extract path (remove /api/v1 prefix)
      const path = req.path.replace('/api/v1', '');

      // Route request
      const result = await this.gatewayService.routeRequest(
        req.method,
        path,
        req.body,
        req.headers,
      );

      // Send response
      res.status(HttpStatus.OK).json(result);
    } catch (error) {
      // Error handling
      const status = error.status || HttpStatus.INTERNAL_SERVER_ERROR;
      const message = error.message || '内部服务器错误';

      res.status(status).json({
        statusCode: status,
        message,
        timestamp: new Date(),
      });
    }
  }
}

