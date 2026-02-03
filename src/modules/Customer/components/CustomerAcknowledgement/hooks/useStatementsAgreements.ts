import { useQuery } from "@tanstack/react-query"
import { getStatementsAgreements } from "@/api/services/customer"

export const useStatementsAgreements = () => {
    return useQuery({
        queryKey: ["statements-agreements"],
        queryFn: getStatementsAgreements,
    })
}
