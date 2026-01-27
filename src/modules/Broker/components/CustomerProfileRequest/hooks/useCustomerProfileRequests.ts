import { useQuery } from "@tanstack/react-query"
import { listApplicationAccountPendingByBroker } from "@/api/services/broker"

export const useCustomerProfileRequests = () => {
    return useQuery({
        queryKey: ["customer-profile-requests"],
        queryFn: listApplicationAccountPendingByBroker,
    })
}
