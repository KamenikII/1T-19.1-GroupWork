import { Column, CreateDateColumn, Entity, ManyToOne, OneToMany, PrimaryGeneratedColumn, UpdateDateColumn } from 'typeorm';
import { Booking } from '../bookings/booking.entity';
import { User } from '../users/user.entity';

@Entity('events')
export class Event {
	@PrimaryGeneratedColumn()
	id: number;

	@Column()
	title: string;

	@Column({ type: 'text', nullable: true })
	description?: string;

	@Column({ type: 'datetime' })
	dateTime: Date;

	@Column({ type: 'int', default: 0 })
	availableSeats: number;

	@ManyToOne(() => User, (user) => user.eventsOrganized, { eager: true, onDelete: 'SET NULL', nullable: true })
	organizer: User | null;

	@OneToMany(() => Booking, (booking) => booking.event)
	bookings: Booking[];

	@CreateDateColumn()
	createdAt: Date;

	@UpdateDateColumn()
	updatedAt: Date;
}
