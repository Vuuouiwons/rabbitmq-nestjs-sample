import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { rmqOptions } from './rmq/rmq.options';
import { DocumentBuilder } from '@nestjs/swagger';
import { SwaggerModule } from '@nestjs/swagger';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  const config = new DocumentBuilder()
    .setTitle('RabbitMQ Sample')
    .setDescription('RabbitMQ example for multiple queue and processors')
    .setVersion('1.0')
    .build();

  const documentFactory = () => SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('docs', app, documentFactory);

  rmqOptions.forEach(option => {
    app.connectMicroservice(option);
  });

  await app.startAllMicroservices();
  await app.listen(process.env.PORT || 3000);
  console.log('Microservice is listening...');
}

bootstrap();