import { useQuery } from "@tanstack/react-query"
import { getGeneralStatusAccounts } from "@/api/services/broker"
import { getClosedPrices } from "@/api/services/global"

export const useHoldingsReport = () => {
    const holdingsQuery = useQuery({
        queryKey: ["holdings-report"],
        queryFn: getGeneralStatusAccounts,
    })

    const pricesQuery = useQuery({
        queryKey: ["closed-prices"],
        queryFn: getClosedPrices,
    })

    const isLoading = holdingsQuery.isLoading || pricesQuery.isLoading

    return {
        holdings: holdingsQuery.data,
        prices: pricesQuery.data,
        isLoading,
    }
}
