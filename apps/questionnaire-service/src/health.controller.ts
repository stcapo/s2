/**
 * Health Check Controller
 * Endpoint: /api/health (bypasses global prefix)
 */

import { Controller, Get, HttpCode, HttpStatus } from '@nestjs/common';

@Controller()
export class HealthController {
  @Get('/api/health')
  @HttpCode(HttpStatus.OK)
  health() {
    return {
      status: 'ok',
      service: 'questionnaire-service',
      timestamp: new Date().toISOString(),
    };
  }
}

