import { RequestGrid } from "../components/request-grid"
import { HeaderPage } from "@/modules/core/components/header-page"

const RequestsPage = () => {
    return (
        <>
            <HeaderPage
                title="Solicitudes de citas"
                description="Gestiona las solicitudes de citas de los pacientes desde esta sección."
            />

            <RequestGrid/>
        </>
    )
}

export default RequestsPage