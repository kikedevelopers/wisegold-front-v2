import { useQuery } from "@tanstack/react-query"
import { listAdminCustomers } from "@/api/services/admin"
import type { ListAdminCustomersResponse } from "@/api/types/admin/ListCustomers"

const QUERY_KEY = "adminCustomers"

export const useGetAdminCustomers = () => {
    return useQuery<ListAdminCustomersResponse, Error>({
        queryKey: [QUERY_KEY],
        queryFn: listAdminCustomers,
    })
}
