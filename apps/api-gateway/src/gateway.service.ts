/**
 * API Gateway Service
 * Routes requests to appropriate microservices
 * Charset: UTF-8mb4
 */

import { Injectable, HttpException, HttpStatus } from '@nestjs/common';
import { HttpService } from '@nestjs/axios';
import { firstValueFrom } from 'rxjs';
import { SERVICE_ROUTES } from './gateway.config';

@Injectable()
export class GatewayService {
  constructor(private readonly httpService: HttpService) {}

  /**
   * Route request to appropriate service
   */
  async routeRequest(
    method: string,
    path: string,
    body?: any,
    headers?: any,
  ): Promise<any> {
    // Find matching route
    const route = SERVICE_ROUTES.find(
      (r) => path.startsWith(r.path) && r.methods.includes(method),
    );

    if (!route) {
      throw new HttpException('路由未找到', HttpStatus.NOT_FOUND);
    }

    // Build target URL
    const targetUrl = `http://${route.service}:${route.port}/api/v1${path}`;

    try {
      // Forward request
      const response = await firstValueFrom(
        this.httpService.request<any>({
          method: method.toLowerCase() as any,
          url: targetUrl,
          data: body,
          headers: {
            ...headers,
            'Content-Type': 'application/json',
          },
        }),
      );

      return response.data;
    } catch (error: any) {
      if (error.response) {
        throw new HttpException(
          error.response.data,
          error.response.status || HttpStatus.INTERNAL_SERVER_ERROR,
        );
      }

      throw new HttpException(
        '服务不可用',
        HttpStatus.SERVICE_UNAVAILABLE,
      );
    }
  }

  /**
   * Health check for all services
   */
  async healthCheck(): Promise<any> {
    const services = new Set(SERVICE_ROUTES.map((r) => r.service));
    const health: Record<string, any> = {};

    for (const service of services) {
      const route = SERVICE_ROUTES.find((r) => r.service === service);
      if (!route) continue;

      try {
        const response = await firstValueFrom(
          this.httpService.get(
            `http://${service}:${route.port}/health`,
            { timeout: 5000 },
          ),
        );

        health[service] = {
          status: 'healthy',
          timestamp: new Date(),
        };
      } catch (error) {
        health[service] = {
          status: 'unhealthy',
          error: error.message,
          timestamp: new Date(),
        };
      }
    }

    return health;
  }

  /**
   * Get service information
   */
  getServiceInfo(): any {
    return {
      name: 'OQS API Gateway',
      version: '1.0.0',
      services: SERVICE_ROUTES.map((r) => ({
        name: r.service,
        port: r.port,
        routes: r.path,
        methods: r.methods,
      })),
      charset: 'UTF-8mb4',
      environment: process.env.NODE_ENV || 'development',
    };
  }
}

