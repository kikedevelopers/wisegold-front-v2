import { useQuery } from "@tanstack/react-query"
import { getTransactionDetailsAccountById } from "@/api/services/account"

export const useGetTransactionDetails = (accountId: string | null) => {
    return useQuery({
        queryKey: ["transaction-details", accountId],
        queryFn: () => getTransactionDetailsAccountById(accountId!),
        enabled: !!accountId,
        staleTime: 5 * 60 * 1000,
    })
}
