import { Controller, Get, UseGuards } from '@nestjs/common';
import { ApiKeyGuard } from './auth/api-key.guard';

@Controller('dashboard')
export class DashboardController {

  @UseGuards(ApiKeyGuard)
  @Get('metrics')
  getSystemMetrics() {
    return {
      status: 'success',
      data: { activeUsers: 154, cpuLoad: '45%', memoryUsage: '2GB' }
    };
  }
}