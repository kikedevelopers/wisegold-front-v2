import { useQuery } from "@tanstack/react-query"
import { getIdentityValidationById } from "@/api/services/admin"

export const useGetIdentityValidationById = (id: string | null) => {
    return useQuery({
        queryKey: ["admin", "identity-validation", id],
        queryFn: () => getIdentityValidationById(id!),
        enabled: !!id,
    })
}
