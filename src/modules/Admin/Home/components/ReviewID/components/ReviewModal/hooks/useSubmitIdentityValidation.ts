import { useMutation, useQueryClient } from "@tanstack/react-query"
import { submitIdentityValidation } from "@/api/services/admin"
import type { SubmitIdentityValidationRequest } from "@/api/services/admin/schemas/submitIdentityValidationSchema"
import { notifySuccess, notifyError } from "@/utils/notify"

export const useSubmitIdentityValidation = () => {
    const queryClient = useQueryClient()

    return useMutation({
        mutationFn: (payload: SubmitIdentityValidationRequest) =>
            submitIdentityValidation(payload),
        onSuccess: (response) => {
            notifySuccess(response.message || "Identity validation submitted successfully")
            queryClient.invalidateQueries({ queryKey: ["admin", "identity-validations"] })
        },
        onError: (error: Error) => {
            notifyError(error.message || "Failed to submit identity validation")
        },
    })
}
