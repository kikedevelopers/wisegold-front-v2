import { useQuery } from "@tanstack/react-query"
import { getClientDetailsById } from "@/api/services/admin"

export const useGetClientDetails = (customerId: string) => {
    return useQuery({
        queryKey: ["client-details", customerId],
        queryFn: () => getClientDetailsById(customerId),
        enabled: !!customerId,
        staleTime: 5 * 60 * 1000,
        retry: 2,
        retryDelay: (attemptIndex) => Math.min(1000 * 2 ** attemptIndex, 30000),
        refetchOnWindowFocus: false,
    })
}
