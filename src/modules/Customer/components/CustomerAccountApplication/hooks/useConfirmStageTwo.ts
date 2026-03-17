import { useMutation } from "@tanstack/react-query"
import { confirmStageTwo } from "@/api/services/customer"
import {
    confirmStageTwoResponseSchema,
    transformConfirmStageTwoData,
    type ConfirmStageTwoTransformed,
} from "@/api/services/customer/schemas/confirmStageTwoSchema"
import type { ConfirmStageTwoPayload } from "@/api/types/customer"

export const useConfirmStageTwo = () => {
    const mutation = useMutation({
        mutationFn: async (payload: ConfirmStageTwoPayload) => {
            const response = await confirmStageTwo(payload)
            const validatedData = confirmStageTwoResponseSchema.parse(response)
            return transformConfirmStageTwoData(validatedData.data)
        },
    })

    return {
        confirmStageTwo: mutation.mutate,
        confirmStageTwoAsync: mutation.mutateAsync,
        confirmData: mutation.data as ConfirmStageTwoTransformed | undefined,
        isLoading: mutation.isPending,
        isSuccess: mutation.isSuccess,
        isError: mutation.isError,
        error: mutation.error,
        reset: mutation.reset,
    }
}
