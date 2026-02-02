import { useMutation } from "@tanstack/react-query"
import {
    registerCustomerProfileStepOne,
    registerCustomerProfileStepTwo,
    registerCustomerProfileStepThree
} from "@/api/services/customer"
import type {
    RegisterCustomerProfileStepOnePayload,
    RegisterCustomerProfileStepTwoPayload,
    RegisterCustomerProfileStepThreePayload
} from "@/api/types/customer"
import { useSnackbar } from "notistack"

interface RegisterCustomerProfilePayload {
    step_1: RegisterCustomerProfileStepOnePayload
    step_2: RegisterCustomerProfileStepTwoPayload
    step_3: RegisterCustomerProfileStepThreePayload
}

export const useRegisterCustomerProfile = () => {
    const { enqueueSnackbar } = useSnackbar()

    const mutation = useMutation({
        mutationFn: async (payload: RegisterCustomerProfilePayload) => {
            const [stepOneResult, stepTwoResult, stepThreeResult] = await Promise.all([
                registerCustomerProfileStepOne(payload.step_1),
                registerCustomerProfileStepTwo(payload.step_2),
                registerCustomerProfileStepThree(payload.step_3)
            ])

            return {
                stepOne: stepOneResult,
                stepTwo: stepTwoResult,
                stepThree: stepThreeResult
            }
        },
        onError: () => {
            enqueueSnackbar("An error occurred while saving your profile. Please try again.", {
                variant: "error"
            })
        }
    })

    return mutation
}
