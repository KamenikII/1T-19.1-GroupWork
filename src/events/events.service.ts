import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Event } from './event.entity';
import { User } from '../users/user.entity';

@Injectable()
export class EventsService {
	constructor(
		@InjectRepository(Event)
		private readonly eventsRepository: Repository<Event>,
		@InjectRepository(User)
		private readonly usersRepository: Repository<User>,
	) {}

  async create(data: { title: string; description?: string; dateTime: string | Date; availableSeats: number; organizerId: number }) {
    const organizer = await this.usersRepository.findOne({ where: { id: data.organizerId } });
    if (!organizer) throw new Error('Organizer not found');
		const event = this.eventsRepository.create({
			title: data.title,
			description: data.description,
			dateTime: new Date(data.dateTime),
			availableSeats: data.availableSeats,
      organizer: organizer,
		});
		return this.eventsRepository.save(event);
	}

  findAll(page = 1, limit = 10) {
    const skip = (page - 1) * limit;
    return this.eventsRepository.find({ skip, take: limit, order: { dateTime: 'ASC' } });
  }

  async findById(id: number) {
    return this.eventsRepository.findOne({ where: { id } });
  }

  async updateEvent(eventId: number, organizerId: number, updates: Partial<Pick<Event, 'title' | 'description' | 'dateTime' | 'availableSeats'>>) {
    const event = await this.findById(eventId);
    if (!event) throw new Error('Event not found');
    if (!event.organizer || event.organizer.id !== organizerId) {
      throw new Error('Not authorized to update this event');
    }
    if (updates.title !== undefined) event.title = updates.title;
    if (updates.description !== undefined) event.description = updates.description;
    if (updates.dateTime !== undefined) event.dateTime = new Date(updates.dateTime);
    if (updates.availableSeats !== undefined) event.availableSeats = updates.availableSeats;
    return this.eventsRepository.save(event);
  }

  async deleteEvent(eventId: number, organizerId: number) {
    const event = await this.findById(eventId);
    if (!event) throw new Error('Event not found');
    if (!event.organizer || event.organizer.id !== organizerId) {
      throw new Error('Not authorized to delete this event');
    }
    await this.eventsRepository.remove(event);
    return { success: true };
  }
}
