import { useQuery } from "@tanstack/react-query";
import { userServices } from "../services";
import { useNavigate } from "react-router";


export const useUsers = () => {

    const navigate = useNavigate();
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

    return {
        users: data?.data?.users || [],
        isPending,
        error,
    }
}