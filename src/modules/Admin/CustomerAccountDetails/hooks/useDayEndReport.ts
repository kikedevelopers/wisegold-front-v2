import { useQuery } from "@tanstack/react-query"
import { getDayEndReportByAccountId } from "@/api/services/admin"

export const useDayEndReport = (accountId: string | null) => {
    return useQuery({
        queryKey: ["dayEndReport", accountId],
        queryFn: () => getDayEndReportByAccountId(accountId!),
        enabled: !!accountId,
        staleTime: 1000 * 60 * 5,
        retry: 1,
    })
}
