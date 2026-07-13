import type { User } from "./auth";

export interface LoginData {
    token: string;
    user: User;
}