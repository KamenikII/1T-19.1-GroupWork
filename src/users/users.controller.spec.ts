import { Test } from '@nestjs/testing';
import { UsersController } from './users.controller';
import { UsersService } from './users.service';

describe('UsersController', () => {
  let controller: UsersController;
  const service = {
    findByEmail: jest.fn(),
    findById: jest.fn(),
    updateProfile: jest.fn(),
  };

  beforeEach(async () => {
    const moduleRef = await Test.createTestingModule({
      controllers: [UsersController],
      providers: [{ provide: UsersService, useValue: service }],
    }).compile();

    controller = moduleRef.get(UsersController);
    jest.clearAllMocks();
  });

  it('getByEmail returns masked user', async () => {
    service.findByEmail.mockResolvedValue({ id: 1, email: 'a@b.com', name: 'Alice' });
    const res = await controller.getByEmail('a@b.com');
    expect(res).toEqual({ id: 1, email: 'a@b.com', name: 'Alice' });
  });

  it('getProfile returns current profile', async () => {
    service.findById.mockResolvedValue({ id: 2, email: 'c@d.com', name: 'Carl', role: 'participant' });
    const res = await controller.getProfile({ userId: 2 });
    expect(res).toEqual({ id: 2, email: 'c@d.com', name: 'Carl', role: 'participant' });
  });
});


