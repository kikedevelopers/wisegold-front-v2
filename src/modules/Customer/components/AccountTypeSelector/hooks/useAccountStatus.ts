import { useQuery } from "@tanstack/react-query"
import { getGeneralStatus } from "@/api/services/account"
import { 
    accountStatusResponseSchema, 
    transformAccountStatusData,
    type AccountStatusTransformed 
} from "@/api/services/account/schemas/accountStatusSchema"

export const useAccountStatus = () => {
    const query = useQuery({
        queryKey: ["account-status"],
        queryFn: async () => {
            const response = await getGeneralStatus()
            const validatedData = accountStatusResponseSchema.parse(response)
            return transformAccountStatusData(validatedData.data)
        },
        staleTime: 1000 * 60 * 5,
        retry: 1,
    })

    return {
        accountStatus: query.data as AccountStatusTransformed | undefined,
        isLoading: query.isLoading,
        isError: query.isError,
        error: query.error,
        refetch: query.refetch,
    }
}
