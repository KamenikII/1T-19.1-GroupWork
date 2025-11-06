import { Column, CreateDateColumn, Entity, OneToMany, PrimaryGeneratedColumn, UpdateDateColumn } from 'typeorm';
import { Booking } from '../bookings/booking.entity';
import { Event } from '../events/event.entity';

@Entity('users')
export class User {
	@PrimaryGeneratedColumn()
	id: number;

	@Column({ unique: true })
	email: string;

	@Column()
	password: string;

	@Column({ nullable: true })
	name?: string;

	@Column({ type: 'enum', enum: ['organizer', 'participant'], default: 'participant' })
	role: 'organizer' | 'participant';

	@OneToMany(() => Booking, (booking) => booking.user)
	bookings: Booking[];

	@OneToMany(() => Event, (event) => event.organizer)
	eventsOrganized: Event[];

	@CreateDateColumn()
	createdAt: Date;

	@UpdateDateColumn()
	updatedAt: Date;
}
