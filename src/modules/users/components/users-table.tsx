import { SearchInput } from "@/modules/core/components/search-input"
import { CreateUserDialog } from "@/modules/users/components/create-user-dialog"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/modules/core/components/table"
import { PaginationButtons } from "@/modules/core/components/pagination-buttons"

export const UsersTable = () => {
    return (
        <section>
            <div className="table-container">
                <div className="mb-4 flex flex-col items-start gap-4 md:flex-row md:justify-between md:items-center">
                    <SearchInput className="max-w-sm"/>
                    <CreateUserDialog/>
                </div>
                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead>Nombre</TableHead>
                            <TableHead>Apellido</TableHead>
                            <TableHead>Correo electronico</TableHead>
                            <TableHead>F. Creación</TableHead>
                            <TableHead>Acciones</TableHead>
                        </TableRow>
                    </TableHeader>

                    <TableBody>
                        <TableRow>
                            <TableCell>Juan</TableCell>
                            <TableCell>Pérez</TableCell>
                            <TableCell>juan@corre.com</TableCell>
                            <TableCell>01/01/2023</TableCell>
                            <TableCell>
                                <button className="btn-edit">Editar</button>
                                <button className="btn-delete">Eliminar</button>
                            </TableCell>
                        </TableRow>
                    </TableBody>

                </Table>

                <PaginationButtons lastPage={5}/>
            </div>
        </section>
    )
}
