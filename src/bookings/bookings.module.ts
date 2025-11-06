import { Module } from '@nestjs/common';
import { BookingsService } from './bookings.service';
import { BookingsController } from './bookings.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Booking } from './booking.entity';
import { UsersModule } from '../users/users.module';
import { EventsModule } from '../events/events.module';
import { User } from '../users/user.entity';
import { Event } from '../events/event.entity';
import { BookingSeatsAvailableConstraint } from './validators/booking-seats.validator';

@Module({
  imports: [TypeOrmModule.forFeature([Booking, User, Event]), UsersModule, EventsModule],
  providers: [BookingsService, BookingSeatsAvailableConstraint],
  controllers: [BookingsController]
})
export class BookingsModule {}
