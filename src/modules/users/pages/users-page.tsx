import { HeaderPage } from "@/modules/core/components/header-page";
import { UsersTable } from "@/modules/users/components/users-table";
import { UsersOverviewStats } from "../components/users-overview-stats";


export default function UsersPage() {
    return (
        <>
            <HeaderPage
                title='Gestión de Usuarios'
                description='Aquí puedes gestionar los usuarios del sistema, incluyendo la creación, edición y eliminación de cuentas.'
            />

            <UsersOverviewStats/>
            
            <UsersTable />
        </>
    );
}