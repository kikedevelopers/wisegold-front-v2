import { useQuery } from "@tanstack/react-query"
import { getBrokerClientDetails } from "@/api/services/broker"

export const useBrokerClientDetails = (clientId: string | null) => {
    return useQuery({
        queryKey: ["brokerClientDetails", clientId],
        queryFn: () => getBrokerClientDetails(clientId!),
        enabled: !!clientId,
        staleTime: 5 * 60 * 1000,
    })
}
