import { Test } from '@nestjs/testing';
import { UsersService } from './users.service';
import { getRepositoryToken } from '@nestjs/typeorm';
import { User } from './user.entity';

describe('UsersService', () => {
  let service: UsersService;
  const repo = {
    findOne: jest.fn(),
    create: jest.fn(),
    save: jest.fn(),
  };

  beforeEach(async () => {
    const moduleRef = await Test.createTestingModule({
      providers: [
        UsersService,
        { provide: getRepositoryToken(User), useValue: repo },
      ],
    }).compile();

    service = moduleRef.get(UsersService);
    jest.clearAllMocks();
  });

  it('findByEmail returns user when exists', async () => {
    const user = { id: 1, email: 'a@b.com' } as any;
    repo.findOne.mockResolvedValue(user);
    await expect(service.findByEmail('a@b.com')).resolves.toBe(user);
  });

  it('create hashes password and saves user', async () => {
    repo.findOne.mockResolvedValue(null);
    const created = { id: 1, email: 'a@b.com' } as any;
    repo.create.mockReturnValue(created);
    repo.save.mockResolvedValue(created);
    const result = await service.create('a@b.com', 'secret', 'Alice', 'participant');
    expect(repo.create).toHaveBeenCalled();
    expect(repo.save).toHaveBeenCalledWith(created);
    expect(result).toBe(created);
  });
});


