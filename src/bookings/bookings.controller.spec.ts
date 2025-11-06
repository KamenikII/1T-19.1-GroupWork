import { Test } from '@nestjs/testing';
import { BookingsController } from './bookings.controller';
import { BookingsService } from './bookings.service';

describe('BookingsController', () => {
  let controller: BookingsController;
  const service = {
    create: jest.fn(),
    findByUser: jest.fn(),
    cancelBooking: jest.fn(),
  };

  beforeEach(async () => {
    const moduleRef = await Test.createTestingModule({
      controllers: [BookingsController],
      providers: [{ provide: BookingsService, useValue: service }],
    }).compile();
    controller = moduleRef.get(BookingsController);
    jest.clearAllMocks();
  });

  it('myBookings delegates to service', () => {
    service.findByUser.mockResolvedValue([]);
    controller.myBookings({ userId: 1 });
    expect(service.findByUser).toHaveBeenCalledWith(1);
  });
});


