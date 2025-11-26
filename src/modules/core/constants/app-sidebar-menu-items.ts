import { Calendar01Icon, DocumentAttachmentIcon, Home01Icon, IdentityCardIcon, UserGroupIcon } from "hugeicons-react";

export const APP_SIDEBAR_MENU_ITEMS = [
    {
        title: 'Dashboard',
        path: '/admin/home',
        icon: Home01Icon
    },
    {
        title: 'Pacientes',
        path: '/admin/customers',
        icon: UserGroupIcon
    },
    {
        title: 'Citas',
        path: '/admin/appointments',
        icon: Calendar01Icon
    },
    {
        title: 'Solicitudes',
        path: '/admin/appointments-requests',
        icon: DocumentAttachmentIcon
    },
    {
        title: 'Usuarios',
        path: '/admin/users',
        icon: IdentityCardIcon
    },
]