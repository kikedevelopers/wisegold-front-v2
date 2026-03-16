import { useMutation } from "@tanstack/react-query"
import { registerAccount } from "@/api/services/customer"
import {
    registerAccountResponseSchema,
    transformRegisterAccountData,
    type RegisterAccountTransformed,
} from "@/api/services/customer/schemas/registerAccountSchema"
import type { RegisterAccountPayload } from "@/api/types/customer"

export const useRegisterAccount = () => {
    const mutation = useMutation({
        mutationFn: async (payload: RegisterAccountPayload) => {
            const response = await registerAccount(payload)
            const validatedData = registerAccountResponseSchema.parse(response)
            return transformRegisterAccountData(validatedData.data)
        },
    })

    return {
        registerAccount: mutation.mutate,
        registerAccountAsync: mutation.mutateAsync,
        accountData: mutation.data as RegisterAccountTransformed | undefined,
        isLoading: mutation.isPending,
        isSuccess: mutation.isSuccess,
        isError: mutation.isError,
        error: mutation.error,
        reset: mutation.reset,
    }
}
