import { Button } from "@/modules/core/components/button"
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from "@/modules/core/components/dialog"
import { Mail01Icon, SmartPhone01Icon } from "hugeicons-react"
import { useState } from "react";
import type { AppointmentRequest } from "../interfaces/get-appoinment-requests-response.interface";

import { Label } from "@/modules/core/components/label";
import { RadioGroup, RadioGroupItem } from "@/modules/core/components/radio-group";
import { useAppointmentRequests } from "../hooks/use-appointment-requests";


interface Props {
    request: AppointmentRequest;
}

export const RequestDetailsDialog = ({ request }: Props) => {

    const [requestStatus, setRequestStatus] = useState(request.status);
    const { handleUpdateStatus } = useAppointmentRequests();
    const handleStatusChange = (value: 'Aprobado' | 'Pendiente' | 'Rechazado') => {
        setRequestStatus(value);
        handleUpdateStatus(request.id, value);
    }


    return (
        <Dialog>
            <DialogTrigger asChild>
                <Button>
                    Ver detalles
                </Button>
            </DialogTrigger>
            <DialogContent>
                <DialogHeader>
                    <DialogTitle>Detalles de la solicitud</DialogTitle>
                </DialogHeader>
                <div className='border-t border-white/10 my-4'></div>

                <div className="space-y-4">
                    <p className='text-white text-lg'>{request.customer.name + ' ' + request.customer.lastname}</p>

                    <p className='text-white/70 text-sm mb-2 flex-center gap-2'>
                        <SmartPhone01Icon className='size-5' />{request.customer.phone}
                    </p>
                    <p className='text-white/70 text-sm mb-2 flex-center gap-2'>
                        <Mail01Icon className='size-5' />{request.customer.email}
                    </p>
                </div>

                <div className='border-t border-white/10 my-4'></div>
                <div className="space-y-2">
                    <h4>Descripcion del dolor</h4>
                    <p className='text-white/70 text-sm mb-2'>{request.description}</p>
                </div>

                <div className='border-t border-white/10 my-4'></div>
                <h4>Estado de la solicitud</h4>

                <RadioGroup value={requestStatus} className="flex">
                    <div
                        onClick={() => handleStatusChange('Aprobado')}
                        className={requestStatus === "Aprobado" ? "request-status-options-active" : "request-status-options"}
                    >
                        <RadioGroupItem value="Aprobado" id="Aprobado" />
                        <Label htmlFor="option-one">Aprobado</Label>
                    </div>
                    <div
                        onClick={() => handleStatusChange('Pendiente')}
                        className={requestStatus === "Pendiente" ? "request-status-options-active" : "request-status-options"}
                    >
                        <RadioGroupItem value="Pendiente" id="Pendiente" />
                        <Label htmlFor="option-one">Pendiente</Label>
                    </div>
                    <div
                        onClick={() => handleStatusChange('Rechazado')}
                        className={requestStatus === "Rechazado" ? "request-status-options-active" : "request-status-options"}
                    >
                        <RadioGroupItem value="Rechazado" id="Rechazado" />
                        <Label htmlFor="option-one">Rechazado</Label>
                    </div>
                </RadioGroup>
                <div>

                </div>

            </DialogContent>
        </Dialog >
    )
}
