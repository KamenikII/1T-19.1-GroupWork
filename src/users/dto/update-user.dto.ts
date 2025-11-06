import { IsEmail, IsEnum, IsOptional, IsString, Matches, MinLength } from 'class-validator';

export class UpdateUserDto {
	@IsOptional()
	@IsEmail()
	email?: string;

	@IsOptional()
	@IsString()
	@MinLength(8)
	@Matches(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^\w\s]).+$/, {
		message: 'password must include uppercase, lowercase, number, and special character',
	})
	password?: string;

	@IsOptional()
	@IsString()
	name?: string;

	@IsOptional()
	@IsEnum(['organizer', 'participant'])
	role?: 'organizer' | 'participant';
}


