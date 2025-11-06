import { IsDateString, IsInt, IsNotEmpty, IsOptional, IsString, Min } from 'class-validator';
import { IsFutureDate } from '../../common/validators/is-future-date.validator';

export class CreateEventDto {
	@IsString()
	@IsNotEmpty()
	title: string;

	@IsOptional()
	@IsString()
	description?: string;

	@IsDateString()
	@IsFutureDate()
	dateTime: string;

	@IsInt()
	@Min(0)
	availableSeats: number;

	@IsOptional()
	@IsInt()
	organizerId?: number;
}


