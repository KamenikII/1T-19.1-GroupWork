import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Booking } from './booking.entity';
import { User } from '../users/user.entity';
import { Event } from '../events/event.entity';

@Injectable()
export class BookingsService {
	constructor(
		@InjectRepository(Booking)
		private readonly bookingsRepository: Repository<Booking>,
		@InjectRepository(User)
		private readonly usersRepository: Repository<User>,
		@InjectRepository(Event)
		private readonly eventsRepository: Repository<Event>,
	) {}

  async create(userId: number, eventId: number, numberOfSeats: number) {
		const user = await this.usersRepository.findOne({ where: { id: userId } });
		const event = await this.eventsRepository.findOne({ where: { id: eventId } });
		if (!user || !event) {
			throw new Error('Invalid user or event');
		}
    if (numberOfSeats <= 0) throw new Error('Invalid number of seats');
    if (event.availableSeats < numberOfSeats) throw new Error('Not enough seats available');
    event.availableSeats -= numberOfSeats;
		const booking = this.bookingsRepository.create({ user, event, numberOfSeats });
    const saved = await this.bookingsRepository.save(booking);
    await this.eventsRepository.save(event);
    return saved;
	}

  async findByUser(userId: number) {
    return this.bookingsRepository.find({ where: { user: { id: userId } } });
  }

  async cancelBooking(bookingId: number, userId: number) {
    const booking = await this.bookingsRepository.findOne({ where: { id: bookingId } });
    if (!booking) throw new Error('Booking not found');
    if (booking.user.id !== userId) throw new Error('Not authorized to cancel this booking');
    const event = await this.eventsRepository.findOne({ where: { id: booking.event.id } });
    if (event) {
      event.availableSeats += booking.numberOfSeats;
      await this.eventsRepository.save(event);
    }
    await this.bookingsRepository.remove(booking);
    return { success: true };
  }
}
