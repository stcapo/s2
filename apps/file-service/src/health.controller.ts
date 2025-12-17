/**
 * Health Check Controller
 * Endpoint: /api/health
 */

import { Controller, Get, HttpCode, HttpStatus } from '@nestjs/common';

@Controller('api')
export class HealthController {
  @Get('health')
  @HttpCode(HttpStatus.OK)
  health() {
    return {
      status: 'ok',
      service: 'file-service',
      timestamp: new Date().toISOString(),
    };
  }
}

