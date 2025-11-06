import { Body, Controller, Delete, Get, Param, Patch, Post, Query, UseGuards } from '@nestjs/common';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';
import { EventsService } from './events.service';
import { Event } from './event.entity';
import { CreateEventDto } from './dto/create-event.dto';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { Roles } from '../auth/roles.decorator';
import { RolesGuard } from '../auth/roles.guard';
import { CurrentUser } from '../auth/current-user.decorator';
import { UpdateEventDto } from './dto/update-event.dto';

@ApiTags('events')
@Controller('events')
export class EventsController {
	constructor(private readonly eventsService: EventsService) {}

  @UseGuards(JwtAuthGuard, RolesGuard)
  @ApiBearerAuth()
  @Roles('organizer')
  @Post()
  create(@CurrentUser() user: { userId: number }, @Body() body: CreateEventDto) {
    return this.eventsService.create({ ...body, organizerId: user.userId });
  }

	@Get()
  findAll(@Query('page') page?: string, @Query('limit') limit?: string) {
    const p = page ? parseInt(page, 10) : 1;
    const l = limit ? Math.min(100, parseInt(limit, 10)) : 10;
    return this.eventsService.findAll(p, l);
	}

  @UseGuards(JwtAuthGuard, RolesGuard)
  @ApiBearerAuth()
  @Roles('organizer')
  @Patch(':id')
  update(@Param('id') id: string, @CurrentUser() user: { userId: number }, @Body() body: UpdateEventDto) {
    const updates: any = { ...body };
    delete updates.organizerId;
    return this.eventsService.updateEvent(parseInt(id, 10), user.userId, updates);
  }

  @UseGuards(JwtAuthGuard, RolesGuard)
  @ApiBearerAuth()
  @Roles('organizer')
  @Delete(':id')
  remove(@Param('id') id: string, @CurrentUser() user: { userId: number }) {
    return this.eventsService.deleteEvent(parseInt(id, 10), user.userId);
  }
}
