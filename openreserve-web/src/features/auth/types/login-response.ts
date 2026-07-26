import type { ApiResponse } from '@/types/api/api-response';
import type { Session } from '@/features/auth/types/session';

export type LoginResponse = ApiResponse<Session>;