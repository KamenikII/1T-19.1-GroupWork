import { IsDateString, IsInt, IsOptional, IsString, Min } from 'class-validator';
import { IsFutureDate } from '../../common/validators/is-future-date.validator';

export class UpdateEventDto {
	@IsOptional()
	@IsString()
	title?: string;

	@IsOptional()
	@IsString()
	description?: string;

	@IsOptional()
	@IsDateString()
	@IsFutureDate()
	dateTime?: string;

	@IsOptional()
	@IsInt()
	@Min(0)
	availableSeats?: number;

	@IsOptional()
	@IsInt()
	organizerId?: number;
}


