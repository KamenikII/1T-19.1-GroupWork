import { Test } from '@nestjs/testing';
import { EventsService } from './events.service';
import { getRepositoryToken } from '@nestjs/typeorm';
import { Event } from './event.entity';
import { User } from '../users/user.entity';

describe('EventsService', () => {
  let service: EventsService;
  const eventsRepo = { create: jest.fn(), save: jest.fn(), find: jest.fn(), findOne: jest.fn(), remove: jest.fn() };
  const usersRepo = { findOne: jest.fn() };

  beforeEach(async () => {
    const moduleRef = await Test.createTestingModule({
      providers: [
        EventsService,
        { provide: getRepositoryToken(Event), useValue: eventsRepo },
        { provide: getRepositoryToken(User), useValue: usersRepo },
      ],
    }).compile();
    service = moduleRef.get(EventsService);
    jest.clearAllMocks();
  });

  it('create requires organizer and saves', async () => {
    usersRepo.findOne.mockResolvedValue({ id: 1 } as any);
    const created = { id: 1 } as any;
    eventsRepo.create.mockReturnValue(created);
    eventsRepo.save.mockResolvedValue(created);
    const res = await service.create({ title: 't', description: 'd', dateTime: new Date(), availableSeats: 10, organizerId: 1 });
    expect(eventsRepo.save).toHaveBeenCalledWith(created);
    expect(res).toBe(created);
  });

  it('findAll paginates', async () => {
    eventsRepo.find.mockResolvedValue([]);
    const res = await service.findAll(2, 5);
    expect(Array.isArray(res)).toBe(true);
    expect(eventsRepo.find).toHaveBeenCalled();
  });
});


