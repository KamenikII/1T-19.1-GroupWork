import { IsInt, Min } from 'class-validator';
import { BookingSeatsAvailable } from '../validators/booking-seats.validator';

export class CreateBookingDto {
	@IsInt()
	eventId: number;

	@IsInt()
	@Min(1)
	@BookingSeatsAvailable()
	numberOfSeats: number;
}


