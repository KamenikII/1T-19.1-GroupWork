import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { registerDecorator, ValidationArguments, ValidationOptions, ValidatorConstraint, ValidatorConstraintInterface } from 'class-validator';
import { Repository } from 'typeorm';
import { Event } from '../../events/event.entity';

@Injectable()
@ValidatorConstraint({ async: true })
export class BookingSeatsAvailableConstraint implements ValidatorConstraintInterface {
	constructor(
		@InjectRepository(Event)
		private readonly eventsRepository: Repository<Event>,
	) {}

	async validate(numberOfSeats: any, args: ValidationArguments) {
		if (typeof numberOfSeats !== 'number') return false;
		const obj: any = args.object;
		const eventId: number | undefined = obj?.eventId;
		if (!eventId) return false;
		const event = await this.eventsRepository.findOne({ where: { id: eventId } });
		if (!event) return false;
		return numberOfSeats <= event.availableSeats;
	}

	defaultMessage(args: ValidationArguments) {
		return `numberOfSeats must not exceed availableSeats for the selected event`;
	}
}

export function BookingSeatsAvailable(validationOptions?: ValidationOptions) {
	return function (object: object, propertyName: string) {
		registerDecorator({
			name: 'bookingSeatsAvailable',
			target: object.constructor,
			propertyName,
			options: validationOptions,
			validator: BookingSeatsAvailableConstraint,
		});
	};
}


