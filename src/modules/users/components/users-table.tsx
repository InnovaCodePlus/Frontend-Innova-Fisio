import { SearchInput } from "@/modules/core/components/search-input"
import { CreateUserDialog } from "@/modules/users/components/create-user-dialog"
import { PaginationButtons } from "@/modules/core/components/pagination-buttons"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/modules/core/components/table"

import { useUsers } from "../hooks/use-users"
import { Spinner } from "@/modules/core/components/spinner"
import { useUser } from "../hooks/use-user"
import { Button } from "@/modules/core/components/button"
import { Alert01Icon, Delete01Icon } from "hugeicons-react"
import { EdirUserDialog } from "./edit-user-dialog"

export const UsersTable = () => {

    const { isRemoving, handleRemove } = useUser();
    const { users, isPending, error, errorMessage } = useUsers();

    if (error) {
        return (
            <section>
                <div className="container flex items-center justify-center gap-2">
                    <Alert01Icon />
                    <span>{errorMessage}</span>
                </div>
            </section>
        )
    }

    if (isPending) {
        return (
            <section>
                <div className="container flex items-center justify-center gap-2">
                    <Spinner /> <span>Cargando...</span>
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

                    {
                        users.length === 0 ? (
                            <p className="text-center py-4 text-xl mx-auto w-full">
                                No se encontro usuarios
                            </p>
                        )
                            : users.map((user) => (
                                <TableBody>
                                    <TableRow key={user.id}>
                                        <TableCell>{user.name}</TableCell>
                                        <TableCell>{user.lastname}</TableCell>
                                        <TableCell>{user.email}</TableCell>
                                        <TableCell>{user.role.name}</TableCell>
                                        <TableCell>
                                            {new Date(user.createdAt).toLocaleDateString()}
                                        </TableCell>
                                        <TableCell>
                                            {/* PASAR POR PROPS EL USUARIO */}
                                            <EdirUserDialog/>
                                            <Button
                                                size={"icon-lg"}
                                                variant='ghost'
                                                disabled={isRemoving}
                                                onClick={() => handleRemove(user.id)}
                                            >
                                                {
                                                    isRemoving && <Spinner />
                                                }
                                                <Delete01Icon className="text-red-500 size-6" />
                                            </Button>
                                        </TableCell>
                                    </TableRow>
                                </TableBody>
                            ))
                    }
                </Table>

                {
                    users.length !== 0 && <PaginationButtons lastPage={5} />
                }
            </div>
        </section>
    )
}
