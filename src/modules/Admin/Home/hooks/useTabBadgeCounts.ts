import { useQuery } from "@tanstack/react-query"
import { listIdentityValidations, listAccountApplications } from "@/api/services/admin"

interface TabBadgeCounts {
    reviewIdCount: number
    accountApplicationsCount: number
}

export const useTabBadgeCounts = (): TabBadgeCounts => {
    const { data: identityValidations = [] } = useQuery({
        queryKey: ["identity-validations-count"],
        queryFn: listIdentityValidations,
        staleTime: 60000,
    })

    const { data: accountApplications = [] } = useQuery({
        queryKey: ["account-applications-count"],
        queryFn: listAccountApplications,
        staleTime: 60000,
    })

    return {
        reviewIdCount: identityValidations.length,
        accountApplicationsCount: accountApplications.length,
    }
}
