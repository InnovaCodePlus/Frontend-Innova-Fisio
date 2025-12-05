import { useMutation, useQueryClient } from "@tanstack/react-query"
import { userServices } from "../services";


export const useUser = () => {


    const queryClient = useQueryClient();

    const removeMutation = useMutation({
        mutationFn: userServices.remove,
        onSuccess: (data) => {},
        onError: (error) => {},
    });

    const handleRemove = (id: string) => {
        removeMutation.mutateAsync(id);
    }

    return {
        isRemoving: removeMutation.isPending,
        handleRemove
    }



}