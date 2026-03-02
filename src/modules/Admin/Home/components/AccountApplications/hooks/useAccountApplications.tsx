import { useQuery } from "@tanstack/react-query"
import { listAccountApplications } from "@/api/services/admin"

export const useAccountApplications = () => {
    const {
        data: applications = [],
        isLoading,
        error,
    } = useQuery({
        queryKey: ["account-applications"],
        queryFn: listAccountApplications,
    })

    return {
        applications,
        isLoading,
        error: error as Error | null,
    }
}
