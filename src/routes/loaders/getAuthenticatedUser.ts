import queryClient from "@/api/queryClient"
import { getAuthenticatedUser } from "@/api/services/auth"
import { notifyError } from "@util/notify"

export const loaderGetAuthenticatedUser = async () => {
    return await queryClient.ensureQueryData({
        queryKey: ["authenticated-user"],
        queryFn: async () => {
            try {
                return await getAuthenticatedUser()
            } catch (error: unknown) {
                const error_value = Object.values(error || {})

                if (["Token has expired"].includes(error_value[0])) {
                    notifyError("Token has expired")
                    console.log("Token has expired")
                }

                throw error
            }
        },
        retry: 0,
    })
}