import { Controller, Get } from '@nestjs/common';
import { ApiResponse } from '@experiencestays/types';

@Controller('health')
export class HealthController {
  @Get()
  getHealth(): ApiResponse<{ status: string; environment: string }> {
    return {
      success: true,
      statusCode: 200,
      message: 'Experience Stays API is healthy and operational',
      data: {
        status: 'ok',
        environment: process.env.NODE_ENV || 'development',
      },
      meta: {
        timestamp: new Date().toISOString(),
      },
    };
  }
}
