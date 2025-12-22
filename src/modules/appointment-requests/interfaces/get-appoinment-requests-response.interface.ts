export interface GetAppointmentRequestsResponse {
    appointmentRequests: AppointmentRequest[];
}

export interface AppointmentRequest {
    id:          string;
    description: string;
    status:      'Aprobado' | 'Pendiente' | 'Rechazado';
    customer:    Customer;
}

export interface Customer {
    id:        string;
    name:      string;
    lastname:  string;
    email:     string;
    phone:     string;
    address:   null | string;
    birthDate: null;
    createdAt: Date;
    updatedAt: Date;
}
