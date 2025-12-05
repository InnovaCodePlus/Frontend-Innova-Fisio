import type { UserSummary } from "./user-summary.type";

export interface GetUsersResponse {
    users: UserSummary[];
    meta: Meta;
}

export interface Meta {
    page: number;
    limit: number;
    lastPage: number;
    totalItems: number;
}

