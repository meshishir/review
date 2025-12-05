import { User } from './users/schemas/user.schema';

declare module 'express' {
    export interface Request {
        user?: User & { id: string; email?: string; role?: string };
    }
}
