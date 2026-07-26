import type { User } from '@/types/domain/user';

export interface Session {
    token: string;
    user: User;
}