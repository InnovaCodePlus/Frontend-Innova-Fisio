import { type FormEvent } from "react";
import { toast } from "sonner";
import { handleError } from "@/modules/core/helpers";
import { useMutation, useQueryClient } from "@tanstack/react-query"
import { userServices } from "../services";


export const useUser = () => {

    const queryClient = useQueryClient();

    // TODO: EDIT FORM STATE

    // TODO: UPDATE EDIT FORM STATE

    // Mutations
    const createMutation = useMutation({
        mutationFn: userServices.create,
        onSuccess: (data) => {
            toast.success(data.message);
            queryClient.invalidateQueries({ queryKey: ['users'] });
        },
        onError: (error) => {
            toast.error(handleError(error) || 'Ocurrió un error inesperado');
        },
    });

    // TODO: Update mutation

    const removeMutation = useMutation({
        mutationFn: userServices.remove,
        onSuccess: (data) => {
            toast.success(data.message);
            queryClient.invalidateQueries({ queryKey: ['users'] });
        },
        onError: (error) => {
            toast.error(handleError(error) || 'Ocurrió un error inesperado');
        },
    });


    // Handlers
    const handleCreate = async (event: FormEvent) => {

        event.preventDefault();
        
        // Obtener los values de los inputs
        const formData = new FormData(event.target as HTMLFormElement);

        const name = formData.get('name') as string;
        const lastname = formData.get('lastname') as string;
        const email = formData.get('email') as string;
        const password = formData.get('password') as string;
        
        if( name.trim() === '' ){
            toast.warning('El nombre es obligatorio');
            return;
        }

        if( lastname.trim() === '' ){
            toast.warning('El apellido es obligatorio');
            return;
        }

        if( email.trim() === '' ){
            toast.warning('El correo electronico es obligatorio');
            return;
        }

        if( password.trim() === '' ){
            toast.warning('La contraseña es obligatoria');
            return;
        }

        await createMutation.mutateAsync({
            name,
            lastname,
            email,
            password,
            roleId: 2,
        });

    }

    // TODO: Update handler


    const handleRemove = (id: string) => {
        removeMutation.mutateAsync(id);
    }

    return {
        isRemoving: removeMutation.isPending,
        isCreating: createMutation.isPending,

        handleRemove,
        handleCreate,
    }
}