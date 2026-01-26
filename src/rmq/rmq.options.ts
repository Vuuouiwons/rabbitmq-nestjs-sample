import { ClientsModuleOptions, MicroserviceOptions, Transport } from '@nestjs/microservices';
import { dummyQueues } from 'src/dummy/dummy.queues';

export const QUEUES = [
  ...dummyQueues
]

export const AMQP_CONNECTION_STRING = `amqp://${process.env.RABBITMQ_USER}:${process.env.RABBITMQ_PASSWORD}@${process.env.RABBITMQ_HOST}:${process.env.RABBITMQ_PORT}/${process.env.RABBITMQ_VHOST}`;

export const DUMMY_CLIENT_MODULES: ClientsModuleOptions = dummyQueues.map((queue) => (
  {
    name: queue.toUpperCase(),
    transport: Transport.RMQ,
    options: {
      urls: [AMQP_CONNECTION_STRING],
      queue: queue,
    },
  }
));

export const rmqOptions: MicroserviceOptions[] = QUEUES.map((queue) => (
  {
    transport: Transport.RMQ,
    options: {
      urls: [AMQP_CONNECTION_STRING],
      queue: queue,
      queueOptions: {
        durable: true,
      },
    },
  }
));