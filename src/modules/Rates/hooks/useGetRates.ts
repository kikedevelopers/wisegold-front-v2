import { useQuery } from "@tanstack/react-query"
import { getRates } from "@/api/services/admin"
import type { RatesTransformed } from "@/api/services/admin/schemas/ratesSchema"

const QUERY_KEY = "rates"

export const useGetRates = () => {
    return useQuery<RatesTransformed, Error>({
        queryKey: [QUERY_KEY],
        queryFn: getRates,
    })
}
