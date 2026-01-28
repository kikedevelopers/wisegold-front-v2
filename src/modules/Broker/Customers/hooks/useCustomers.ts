import { useQuery } from "@tanstack/react-query"
import { listClients } from "@/api/services/broker"

export const useCustomers = () => {
    return useQuery({
        queryKey: ["broker", "customers"],
        queryFn: listClients,
    })
}
