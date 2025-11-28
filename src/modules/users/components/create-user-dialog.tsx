import { Button } from "@/modules/core/components/button"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/modules/core/components/dialog"

export const CreateUserDialog = () => {
    return (
        <Dialog>
            <DialogTrigger>
                <Button>
                    + Nuevo usuario
                </Button>
            </DialogTrigger>
            <DialogContent>
                <DialogHeader>
                    <DialogTitle>Registro de nuevo usuario</DialogTitle>
                    
                </DialogHeader>
            </DialogContent>
        </Dialog>
    )
}
