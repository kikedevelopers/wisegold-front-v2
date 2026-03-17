import { useQuery } from "@tanstack/react-query"
import { getAccountStatusById } from "@/api/services/customer"
import { accountStatusByIdResponseSchema, transformAccountStatusById } from "@/api/services/customer/schemas/accountStatusByIdSchema"

export const useClientData = (accountId: string | null) => {
    return useQuery({
        queryKey: ["account-status-by-id", accountId],
        queryFn: async () => {
            if (!accountId) {
                return null
            }

            const response = await getAccountStatusById(accountId)
            const parsed = accountStatusByIdResponseSchema.safeParse(response)

            if (!parsed.success) {
                console.error("Account status parsing error:", parsed.error)
                return null
            }

            return transformAccountStatusById(parsed.data.data)
        },
        enabled: !!accountId,
    })
}
