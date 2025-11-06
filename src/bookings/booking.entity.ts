import { Column, CreateDateColumn, Entity, ManyToOne, PrimaryGeneratedColumn, UpdateDateColumn } from 'typeorm';
import { User } from '../users/user.entity';
import { Event } from '../events/event.entity';

@Entity('bookings')
export class Booking {
	@PrimaryGeneratedColumn()
	id: number;

	@ManyToOne(() => User, (user) => user.bookings, { eager: true, onDelete: 'CASCADE' })
	user: User;

	@ManyToOne(() => Event, (event) => event.bookings, { eager: true, onDelete: 'CASCADE' })
	event: Event;

	@Column({ type: 'int', default: 1 })
	numberOfSeats: number;

	@CreateDateColumn()
	createdAt: Date;

	@UpdateDateColumn()
	updatedAt: Date;
}
