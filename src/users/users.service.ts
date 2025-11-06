import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User } from './user.entity';
import * as bcrypt from 'bcryptjs';

@Injectable()
export class UsersService {
	constructor(
		@InjectRepository(User)
		private readonly usersRepository: Repository<User>,
	) {}

	async findByEmail(email: string): Promise<User | null> {
		return this.usersRepository.findOne({ where: { email } });
	}

  async findById(id: number): Promise<User | null> {
    return this.usersRepository.findOne({ where: { id } });
  }

	async create(email: string, password: string, name?: string, role: 'organizer' | 'participant' = 'participant'): Promise<User> {
		const existing = await this.findByEmail(email);
		if (existing) {
			throw new Error('Email already registered');
		}
		const hashed = await bcrypt.hash(password, 10);
		const user = this.usersRepository.create({ email, password: hashed, name, role });
		return this.usersRepository.save(user);
	}

  async updateProfile(userId: number, data: { email?: string; password?: string; name?: string }): Promise<User> {
    const user = await this.findById(userId);
    if (!user) throw new Error('User not found');
    if (data.email) {
      const existing = await this.findByEmail(data.email);
      if (existing && existing.id !== userId) {
        throw new Error('Email already in use');
      }
      user.email = data.email;
    }
    if (data.name !== undefined) {
      user.name = data.name;
    }
    if (data.password) {
      user.password = await bcrypt.hash(data.password, 10);
    }
    return this.usersRepository.save(user);
  }
}
