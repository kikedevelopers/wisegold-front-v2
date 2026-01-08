import queryClient from "@/api/queryClient"
import { getAuthenticatedUser } from "@/api/services/auth"

export const loaderGetAuthenticatedUser = async () => {
    return await queryClient.ensureQueryData({
        queryKey: ["authenticated-user"],
        queryFn: () => getAuthenticatedUser(),
    })
}