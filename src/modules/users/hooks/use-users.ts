import { useEffect, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { userServices } from "../services";
import { handleError } from "@/modules/core/helpers";
import { toast } from "sonner";


export const useUsers = () => {

    const [errorMessage, setErrorMessage] = useState<undefined | string>(undefined)
    // const [users, setUsers] = useState<UserSummary[]>([]);

    // const fetchUsers = async () => {
    //     const data = await userServices.findAll();
    //     setUsers(data.users);
    //     return data;
    // }

    // useEffect(() => {
    //     fetchUsers();
    // }, []);

    const { data, isPending, error } = useQuery({
        queryKey: ['users'],
        queryFn: userServices.findAll,
        staleTime: 1000 * 60 * 60 * 24,
    })

    useEffect(() => {
        const errorHandler = handleError(error);
        setErrorMessage(errorHandler);
    }, [error])


    return {
        users: data?.users || [],
        isPending,
        error,
        errorMessage,
    }
}