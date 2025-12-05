import { useUser } from "../hooks/use-user"
import { Label } from "@/modules/core/components/label"
import { Input } from "@/modules/core/components/input"
import { Button } from "@/modules/core/components/button"
import { PencilEdit01Icon } from "hugeicons-react"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogClose } from "@/modules/core/components/dialog"


// TODO: RECIBIR EL USUARIO POR PROPS Y MOSTRAR SUS DATOS EN EL FORMULARIO

export const EdirUserDialog = () => {

    const { handleCreate } = useUser();


    return (
        <Dialog>
            <DialogTrigger asChild>
                <Button
                    size={"icon-lg"}
                    variant='ghost'
                >
                    <PencilEdit01Icon className="size-6" />
                </Button>
            </DialogTrigger>
            <DialogContent>
                <DialogHeader>
                    <DialogTitle>Editar informacion del usuario</DialogTitle>
                </DialogHeader>

                <form onSubmit={handleCreate} className="grid grid-cols-2 gap-6 my-6">
                    <div>
                        <Label className="mb-2">Nombre</Label>
                        <Input
                            type="text"
                            name="name"
                            placeholder="Nombre del usuario"
                        />
                    </div>

                    <div>
                        <Label className="mb-2">Apellidos</Label>
                        <Input
                            type="text"
                            name="lastname"
                            placeholder="Apellidos del usuario"
                        />
                    </div>

                    <div>
                        <Label className="mb-2">Correo electronico</Label>
                        <Input
                            type="text"
                            name="email"
                            placeholder="Ej: example@mail.com"
                        />
                    </div>

                    <div>
                        <Label className="mb-2">Contraseña</Label>
                        <Input
                            type="password"
                            name="password"
                            placeholder="********"
                        />
                    </div>

                    <div className="col-span-2 flex gap-4 justify-end w-full">
                        <DialogClose>
                            <Button variant={"ghost"} type="button">
                                Cancelar
                            </Button>
                        </DialogClose>

                        <Button type="submit">
                            Crear usuario
                        </Button>
                    </div>
                </form>
            </DialogContent>
        </Dialog>
    )
}
