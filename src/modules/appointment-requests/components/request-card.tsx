import type { AppointmentRequest } from '../interfaces/get-appoinment-requests-response.interface'

import { Badge } from '@/modules/core/components/badge';
import { Mail01Icon, SmartPhone01Icon } from 'hugeicons-react';
import { RequestDetailsDialog } from './request-details-dialog';
import { Card, CardContent } from '@/modules/core/components/card'


interface Props {
    request: AppointmentRequest;
}

export const RequestCard = ({ request }: Props) => {


    return (
        <Card>
            <CardContent>
                <p className='text-white text-lg'>{request.customer.name + ' ' + request.customer.lastname}</p>
                <div className='border-t border-white/10 my-4'></div>
                
                <div>
                    <p className='text-white/70 text-sm mb-2 flex-center gap-2'>
                        <SmartPhone01Icon className='size-5'/>{request.customer.phone}
                    </p>
                    <p className='text-white/70 text-sm mb-2 flex-center gap-2'>
                        <Mail01Icon className='size-5'/>{request.customer.email}
                    </p>
                </div>

                <div className='border-t border-white/10 my-4'></div>

                <div className='flex-center gap-2 mb-4'>
                    <span>Estado:</span>
                    <Badge 
                        variant={
                            request.status === "Aprobado" ? "default" :
                            request.status === "Pendiente" ? "warning" :
                            "destructive"
                        }
                    >
                        {request.status}
                    </Badge>
                </div>
                <RequestDetailsDialog request={request}/>
            </CardContent>
        </Card>
    )
}
