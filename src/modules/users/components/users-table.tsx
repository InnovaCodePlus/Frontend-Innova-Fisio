import { SearchInput } from "@/modules/core/components/search-input"
import { CreateUserDialog } from "@/modules/users/components/create-user-dialog"
import { PaginationButtons } from "@/modules/core/components/pagination-buttons"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/modules/core/components/table"

import { useUsers } from "../hooks/use-users"
import { Spinner } from "@/modules/core/components/spinner"
import { useUser } from "../hooks/use-user"
import { Button } from "@/modules/core/components/button"
import { Delete01Icon } from "hugeicons-react"

export const UsersTable = () => {

    const { users, isPending, error } = useUsers();
    const { isRemoving, handleRemove } = useUser();

    if( error ){
        return (
            <section>
                <div className="container flex items-center justify-center gap-2 text-red-600">
                    <span>Error al cargar los usuarios</span>
                </div>
            </section>
        )
    }

    if( isPending ){
        return (
            <section>
                <div className="container flex items-center justify-center gap-2">
                    <Spinner/> <span>Cargando...</span>
                </div>
            </section>
        )
    }

    return (
        <section>
            <div className="table-container">
                <div className="mb-4 flex flex-col items-start gap-4 md:flex-row md:justify-between md:items-center">
                    <SearchInput className="max-w-sm" />
                    <CreateUserDialog />
                </div>

                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead>Nombre</TableHead>
                            <TableHead>Apellido</TableHead>
                            <TableHead>Correo electronico</TableHead>
                            <TableHead>Rol</TableHead>
                            <TableHead>F. Creación</TableHead>
                            <TableHead>Acciones</TableHead>
                        </TableRow>
                    </TableHeader>

                    <TableBody>
                        {
                            users.map((user) => (
                                <TableRow key={user.id}>
                                    <TableCell>{ user.name }</TableCell>
                                    <TableCell>{ user.lastname }</TableCell>
                                    <TableCell>{ user.email }</TableCell>
                                    <TableCell>{ user.role.name }</TableCell>
                                    <TableCell>
                                        { new Date(user.createdAt).toLocaleDateString() }
                                    </TableCell>
                                    <TableCell>
                                        <Button 
                                            variant={"destructive"} 
                                            disabled={isRemoving}
                                            onClick={() => handleRemove(user.id)}    
                                        >
                                            {
                                                isRemoving && <Spinner/>
                                            }
                                            <Delete01Icon/>
                                        </Button>
                                    </TableCell>
                                </TableRow>
                            ))
                        }
                    </TableBody>
                </Table>

                <PaginationButtons lastPage={5} />
            </div>
        </section>
    )
}
