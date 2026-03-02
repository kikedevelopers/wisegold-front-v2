import { useQuery, useMutation } from "@tanstack/react-query"
import { getAccountStatusById, getApertureFile } from "@/api/services/admin"
import type { ApertureFileRequest } from "@/api/services/admin/schemas/apertureFileSchema"

export const useAccountStatus = (accountId: string | null) => {
    return useQuery({
        queryKey: ["accountStatus", accountId],
        queryFn: () => getAccountStatusById(accountId!),
        enabled: !!accountId,
        staleTime: 5 * 60 * 1000,
    })
}

export const useApertureFileMutation = () => {
    return useMutation({
        mutationFn: (payload: ApertureFileRequest) => getApertureFile(payload),
    })
}
