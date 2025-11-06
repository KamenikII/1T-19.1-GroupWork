import { IsInt, IsOptional, Min } from 'class-validator';

export class UpdateBookingDto {
	@IsOptional()
	@IsInt()
	@Min(1)
	numberOfSeats?: number;
}


