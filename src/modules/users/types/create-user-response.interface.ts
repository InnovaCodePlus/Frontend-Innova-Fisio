import type { UserSummary } from "./user-summary.type";

export interface CreateUserResponse { 
    message: string, 
    user: UserSummary 
}