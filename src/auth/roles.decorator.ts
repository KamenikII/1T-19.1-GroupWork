import { SetMetadata } from '@nestjs/common';

export type AppRole = 'organizer' | 'participant';
export const ROLES_KEY = 'roles';
export const Roles = (...roles: AppRole[]) => SetMetadata(ROLES_KEY, roles);


