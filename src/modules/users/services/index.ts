import apiClient from "@/modules/core/lib/api-client";

import type { UserCreateSchema } from "../types/user-create-schema";
import type { GetUsersResponse } from "../types/get-users-response.interface";
import type { CreateUserResponse } from "../types/create-user-response.interface";

export const userServices = {
    findAll: async () => {
        const { data } = await apiClient.get<GetUsersResponse>('/users');
        return data;
    },

    findOne: async () => {

    },

    create: async (user: UserCreateSchema) => {
        const { data } = await apiClient.post<CreateUserResponse>('/users', user);
        return data;
    },

    update: async () => {

    },

    remove: async (id: string) => {
        const { data } = await apiClient.delete<{ message: string }>(`/users/${id}`);
        return data;
    }
}