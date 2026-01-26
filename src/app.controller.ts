import { Controller, Get } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse } from '@nestjs/swagger';
import { AppService } from './app.service';

@ApiTags('Health Check') // Groups endpoints in the UI
@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get('/health')
  @ApiOperation({ summary: 'Check API Status' })
  @ApiResponse({ status: 200, description: 'The service is healthy.' })
  handlHealth() {
    return this.appService.health();
  }
}