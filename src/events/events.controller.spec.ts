import { Test } from '@nestjs/testing';
import { EventsController } from './events.controller';
import { EventsService } from './events.service';

describe('EventsController', () => {
  let controller: EventsController;
  const service = {
    create: jest.fn(),
    findAll: jest.fn(),
    updateEvent: jest.fn(),
    deleteEvent: jest.fn(),
  };

  beforeEach(async () => {
    const moduleRef = await Test.createTestingModule({
      controllers: [EventsController],
      providers: [{ provide: EventsService, useValue: service }],
    }).compile();
    controller = moduleRef.get(EventsController);
    jest.clearAllMocks();
  });

  it('findAll forwards pagination', () => {
    service.findAll.mockResolvedValue([]);
    controller.findAll('1', '10');
    expect(service.findAll).toHaveBeenCalledWith(1, 10);
  });
});


