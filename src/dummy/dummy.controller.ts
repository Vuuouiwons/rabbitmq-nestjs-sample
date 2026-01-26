import { Controller, Post, Body } from '@nestjs/common';
import { MessagePattern, Payload, Ctx, RmqContext } from '@nestjs/microservices';
import { DummyService } from './dummy.service';
import { ApiTags, ApiOperation, ApiResponse } from '@nestjs/swagger';
import { CreateJobDto } from './dto/create.dto';

@ApiTags('Dummy Queues')
@Controller('dummy')
export class DummyController {
  constructor(private readonly dummyService: DummyService) { }

  @MessagePattern('queue1')
  async handleQueue1(
    @Payload() data: any,          // Extracts only the message body
    @Ctx() context: RmqContext     // Extracts RabbitMQ metadata
  ) {
    // Example: If you need to manually acknowledge later
    // const channel = context.getChannelRef();
    // const originalMsg = context.getMessage();

    await this.dummyService.queue1(data, context);
  }

  @MessagePattern('queue2')
  async handleQueue2(
    @Payload() data: any,
    @Ctx() context: RmqContext
  ) {
    await this.dummyService.queue2(data, context);
  }

  @MessagePattern('queue3')
  async handleQueue3(
    @Payload() data: any,
    @Ctx() context: RmqContext
  ) {
    await this.dummyService.queue3(data, context);
  }

  @Post('queue1')
  @ApiOperation({ summary: 'Add a job to Queue 1' })
  @ApiResponse({ status: 201, description: 'Job successfully added to queue.' })
  async handleAddQueue1(@Body() body: CreateJobDto) {
    return this.dummyService.sendToQueue1(body);
  }

  @Post('queue2')
  @ApiOperation({ summary: 'Add a job to Queue 2' })
  @ApiResponse({ status: 201, description: 'Job successfully added to queue.' })
  async handleAddQueue2(@Body() body: CreateJobDto) {
    return this.dummyService.sendToQueue2(body);
  }

  @Post('queue3')
  @ApiOperation({ summary: 'Add a job to Queue 3' })
  @ApiResponse({ status: 201, description: 'Job successfully added to queue.' })
  async handleAddQueue3(@Body() body: CreateJobDto) {
    return this.dummyService.sendToQueue3(body);
  }
}