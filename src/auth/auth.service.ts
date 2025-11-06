import { Injectable } from '@nestjs/common';
import { UsersService } from '../users/users.service';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcryptjs';

@Injectable()
export class AuthService {
	constructor(
		private readonly usersService: UsersService,
		private readonly jwtService: JwtService,
	) {}

	async register(email: string, password: string, name?: string) {
		const user = await this.usersService.create(email, password, name);
		return { id: user.id, email: user.email, name: user.name };
	}

	async validateUser(email: string, password: string) {
		const user = await this.usersService.findByEmail(email);
		if (!user) return null;
		const isValid = await bcrypt.compare(password, user.password);
		if (!isValid) return null;
		return user;
	}

	async login(email: string, password: string) {
		const user = await this.validateUser(email, password);
		if (!user) {
			throw new Error('Invalid credentials');
		}
    const payload = { sub: user.id, email: user.email, role: user.role };
		return {
			access_token: await this.jwtService.signAsync(payload),
		};
	}
}
