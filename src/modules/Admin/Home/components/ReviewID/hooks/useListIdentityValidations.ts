import { useQuery } from "@tanstack/react-query"
import { listIdentityValidations } from "@/api/services/admin"

export const useListIdentityValidations = () => {
    return useQuery({
        queryKey: ["admin", "identity-validations"],
        queryFn: listIdentityValidations,
    })
}
