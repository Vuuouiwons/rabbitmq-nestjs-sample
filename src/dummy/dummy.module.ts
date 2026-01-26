import { Module } from '@nestjs/common';
import { DummyController } from './dummy.controller';
import { DummyService } from './dummy.service';
import { ClientsModule } from '@nestjs/microservices';
import { Transport } from '@nestjs/microservices';
import { AMQP_CONNECTION_STRING } from 'src/rmq/rmq.options';
import { DUMMY_CLIENT_MODULES } from 'src/rmq/rmq.options';

@Module({
    imports: [
        ClientsModule.register(DUMMY_CLIENT_MODULES)
    ],
    controllers: [DummyController],
    providers: [DummyService],
})
export class DummyModule { }
