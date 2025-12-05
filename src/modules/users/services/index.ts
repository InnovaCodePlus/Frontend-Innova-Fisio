import { isAxiosError } from "axios";
import apiClient from "@/modules/core/lib/api-client";
import type { GetUsersResponse } from "../types/get-users-response.interface";

export const userServices = {
    findAll: async () => {
        try {

            const { data } = await apiClient.get<GetUsersResponse>('/users');

            return {
                data,
                error: null,
            };

        } catch (error) {
            if (isAxiosError(error)) {
                return {
                    data: null,
                    error: {
                        message: error.response?.data.message || "Error fetching users",
                        status: error.response?.status || 500,
                    }
                };
            }

            return {
                data: null,
                error: error,
            }
        }
    },

    findOne: async () => {

    },

    create: async () => {

    },

    update: async () => {

    },

    remove: async (id: string) => {
        try {
            
            const { data } = await apiClient.delete<{ message: string }>(`/users/${id}`);
            return data;

        } catch (error) {
            if( isAxiosError(error) ) {
                throw new Error(error.response?.data.message || "Error deleting user");
            }
            throw error;
        }
    }
}