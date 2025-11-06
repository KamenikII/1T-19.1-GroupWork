import { Body, Controller, Delete, Get, Param, Post, UseGuards } from '@nestjs/common';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';
import { BookingsService } from './bookings.service';
import { CreateBookingDto } from './dto/create-booking.dto';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { CurrentUser } from '../auth/current-user.decorator';

@ApiTags('bookings')
@Controller('bookings')
export class BookingsController {
	constructor(private readonly bookingsService: BookingsService) {}

  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @Post()
  create(@CurrentUser() user: { userId: number }, @Body() body: CreateBookingDto) {
    return this.bookingsService.create(user.userId, body.eventId, body.numberOfSeats);
  }

  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @Get('my')
  myBookings(@CurrentUser() user: { userId: number }) {
    return this.bookingsService.findByUser(user.userId);
  }

  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @Delete(':id')
  cancel(@Param('id') id: string, @CurrentUser() user: { userId: number }) {
    return this.bookingsService.cancelBooking(parseInt(id, 10), user.userId);
  }
}
