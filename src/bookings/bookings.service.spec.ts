import { Test } from '@nestjs/testing';
import { BookingsService } from './bookings.service';
import { getRepositoryToken } from '@nestjs/typeorm';
import { Booking } from './booking.entity';
import { User } from '../users/user.entity';
import { Event } from '../events/event.entity';

describe('BookingsService', () => {
  let service: BookingsService;
  const bookingsRepo = { create: jest.fn(), save: jest.fn(), find: jest.fn(), findOne: jest.fn(), remove: jest.fn() };
  const usersRepo = { findOne: jest.fn() };
  const eventsRepo = { findOne: jest.fn(), save: jest.fn() };

  beforeEach(async () => {
    const moduleRef = await Test.createTestingModule({
      providers: [
        BookingsService,
        { provide: getRepositoryToken(Booking), useValue: bookingsRepo },
        { provide: getRepositoryToken(User), useValue: usersRepo },
        { provide: getRepositoryToken(Event), useValue: eventsRepo },
      ],
    }).compile();
    service = moduleRef.get(BookingsService);
    jest.clearAllMocks();
  });

  it('create reduces seats and saves booking', async () => {
    usersRepo.findOne.mockResolvedValue({ id: 1 });
    eventsRepo.findOne.mockResolvedValue({ id: 1, availableSeats: 5 });
    bookingsRepo.create.mockReturnValue({ id: 1 });
    bookingsRepo.save.mockResolvedValue({ id: 1 });
    const res = await service.create(1, 1, 2);
    expect(res).toEqual({ id: 1 });
    expect(eventsRepo.save).toHaveBeenCalled();
  });
});


