import { SetMetadata } from '@nestjs/common';
import { Roles } from '../../users/Enum/roles.enum';

export const ROLES_KEY = 'roles';
export const RolesRequired = (...roles: Roles[]) =>
    SetMetadata(ROLES_KEY, roles);
