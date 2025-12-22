import { useEffect, useState } from "react";
import type { AppointmentRequest, GetAppointmentRequestsResponse } from "../interfaces/get-appoinment-requests-response.interface";
import { io, Socket } from 'socket.io-client';
import { appointmentRequestsService } from "../services";
import { toast } from "sonner";



export const useAppointmentRequests = () => {
    const SOCKET_URL = 'http://localhost:3000/appointment-requests';


    const [socket, setSocket] = useState<Socket | null>(null);
    const [requests, setRequests] = useState<AppointmentRequest[]>([]);


    useEffect(() => {
        const socketInstance = io(SOCKET_URL, {
            transports: ['websocket'],
            reconnection: true,
        });

        setSocket(socketInstance);

        socketInstance.emit('findAllAppointmentRequests');

        socketInstance.on('appointmentRequestsList', (data: GetAppointmentRequestsResponse) => {
            setRequests(data.appointmentRequests);
        })

        socketInstance.on('appointmentRequestCreated', (data: {appointmentRequest: AppointmentRequest}) => {
            // setRequests([...requests, data]);
            console.log(data);

            setRequests((prevState) => {
                return [...prevState, data.appointmentRequest];
            })

        })

    }, [])


    const handleUpdateStatus = async (id: string, status: 'Aprobado' | 'Pendiente' | 'Rechazado') => {
        try {
            
            const { message } = await appointmentRequestsService.changeStatus(id, status );
            toast.success(message);
        } catch (error) {
            console.log(error);
            toast.error('Error al actualizar el estado de la solicitud');
        }
    }


    return {
        requests,
        handleUpdateStatus,
    }

}