import apiClient from "@/modules/core/lib/api-client";


export const appointmentRequestsService = {

    changeStatus: async ( id: string, status: 'Aprobado' | 'Pendiente' | 'Rechazado' ) => {

        try {
            
            const { data } = await apiClient.patch<{ message: string }>(`/appointment-requests/change-status/${id}`, {
                status,
            });
    
            return data;
        } catch (error) {
            console.log(error);
            throw error;
        }

    }

};