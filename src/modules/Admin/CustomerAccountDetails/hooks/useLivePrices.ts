import { useQuery } from "@tanstack/react-query"
import { getLivePrices } from "@/api/services/global"

export const useLivePrices = () => {
    return useQuery({
        queryKey: ["live-prices"],
        queryFn: getLivePrices,
        staleTime: 1000 * 60 * 5,
        refetchInterval: 1000 * 60 * 5,
    })
}
