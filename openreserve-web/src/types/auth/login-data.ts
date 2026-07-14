import type { User } from "@/types/user/user";

export interface LoginData {
    token: string;
    user: User;
}