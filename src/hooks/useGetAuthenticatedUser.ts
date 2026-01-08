import { getAuthenticatedUser } from "@/api/services/auth"
import { useQuery } from "@tanstack/react-query"

export const useGetAuthenticatedUser = () => {
    return useQuery({
        queryKey: ["authenticated-user"],
        queryFn: () => getAuthenticatedUser(),
        refetchOnMount: false,
        refetchOnWindowFocus: false,
    })
}