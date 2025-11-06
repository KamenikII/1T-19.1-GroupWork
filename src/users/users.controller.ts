import { Body, Controller, Get, Param, Patch, UseGuards } from '@nestjs/common';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';
import { UsersService } from './users.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { CurrentUser } from '../auth/current-user.decorator';
import { UpdateUserDto } from './dto/update-user.dto';

@ApiTags('users')
@Controller('users')
export class UsersController {
	constructor(private readonly usersService: UsersService) {}

	@Get(':email')
	async getByEmail(@Param('email') email: string) {
		const user = await this.usersService.findByEmail(email);
		return user ? { id: user.id, email: user.email, name: user.name } : null;
	}

  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @Get('me/profile')
  async getProfile(@CurrentUser() user: { userId: number }) {
    const found = await this.usersService.findById(user.userId);
    if (!found) return null;
    return { id: found.id, email: found.email, name: found.name, role: found.role };
  }

  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @Patch('me/profile')
  async updateProfile(@CurrentUser() user: { userId: number }, @Body() dto: UpdateUserDto) {
    const { role, ...safe } = dto as any; // ignore role changes by regular users
    const updated = await this.usersService.updateProfile(user.userId, safe);
    return { id: updated.id, email: updated.email, name: updated.name, role: updated.role };
  }
}
