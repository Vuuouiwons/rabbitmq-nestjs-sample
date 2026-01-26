import { Injectable, Inject } from '@nestjs/common';
import { RmqContext } from '@nestjs/microservices';
import { ClientProxy } from '@nestjs/microservices';

@Injectable()
export class DummyService {
  constructor(
    @Inject('QUEUE1') private readonly clientOne: ClientProxy,
    @Inject('QUEUE2') private readonly clientTwo: ClientProxy,
    @Inject('QUEUE3') private readonly clientThree: ClientProxy

  ) { }
  async queue1(data, context: RmqContext) {
    console.log(context.getPattern());
    console.log(`Queue1: ${JSON.stringify(data)}`);
    await new Promise((resolve) => setTimeout(resolve, 2000));
  }

  async queue2(data, context: RmqContext) {
    console.log(`Queue2: ${JSON.stringify(data)}`);
    await new Promise((resolve) => setTimeout(resolve, 2000));
  }

  async queue3(data, context: RmqContext) {
    console.log(`Queue3: ${JSON.stringify(data)}`);
    await new Promise((resolve) => setTimeout(resolve, 2000));
  }

  async sendToQueue1(data) {
    this.clientOne.emit('queue1', data);
    return {
      'status': 'queue 1 scheduled'
    }
  }

  async sendToQueue2(data) {
    this.clientTwo.emit('queue2', data);
    return {
      'status': 'queue 2 scheduled'
    }
  }

  async sendToQueue3(data) {
    this.clientThree.emit('queue3', data);
    return {
      'status': 'queue 3 scheduled'
    }
  }
}
