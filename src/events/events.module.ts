import { Module } from '@nestjs/common';
import { EventsService } from './events.service';
import { EventsController } from './events.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Event } from './event.entity';
import { User } from '../users/user.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Event, User])],
  providers: [EventsService],
  controllers: [EventsController],
  exports: [TypeOrmModule],
})
export class EventsModule {}
