import { useQuery } from "@tanstack/react-query"
import { getSimpleBalanceById } from "@/api/services/admin"

export const useSimpleBalance = (accountId: string | null) => {
    return useQuery({
        queryKey: ["simpleBalance", accountId],
        queryFn: () => getSimpleBalanceById(accountId!),
        enabled: !!accountId,
        staleTime: 1000 * 60 * 5, // 5 minutes
        retry: 2,
    })
}
