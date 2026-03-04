import { useQuery } from "@tanstack/react-query"
import { getAccountById } from "@/api/services/broker"

export const useAccountById = (accountId: string | undefined) => {
    return useQuery({
        queryKey: ["accountById", accountId],
        queryFn: () => getAccountById(accountId!),
        enabled: !!accountId,
        staleTime: 5 * 60 * 1000,
    })
}
