import { useQuery } from "@tanstack/react-query"
import { getHoldingsReportData } from "@/api/services/global"
import type { HoldingsReportData } from "@/api/types/global"

export const useHoldingsReport = () => {
    return useQuery<HoldingsReportData>({
        queryKey: ["holdings-report"],
        queryFn: getHoldingsReportData,
        staleTime: 1000 * 60 * 5, // 5 minutes
        refetchInterval: 1000 * 60 * 5, // Refetch every 5 minutes
    })
}
