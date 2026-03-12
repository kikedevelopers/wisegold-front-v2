import { useMutation } from "@tanstack/react-query"
import {
    addRequestIdentity,
    addDocumentIdentification
} from "@/api/services/customer"
import type {
    AddRequestIdentityPayload,
    AddDocumentIdentificationPayload
} from "@/api/types/customer"
import { useSnackbar } from "notistack"

interface RegisterIdentityDocumentPayload {
    step_1: AddRequestIdentityPayload
    step_2?: AddDocumentIdentificationPayload
    step_3?: AddDocumentIdentificationPayload
}

export const useRegisterIdentityDocument = () => {
    const { enqueueSnackbar } = useSnackbar()

    const mutation = useMutation({
        mutationFn: async (payload: RegisterIdentityDocumentPayload) => {

            const documentPromises: Promise<unknown>[] = []

            if (payload.step_2) {
                documentPromises.push(addDocumentIdentification(payload.step_2))
            }

            if (payload.step_3) {
                documentPromises.push(addDocumentIdentification(payload.step_3))
            }

            const stepOneResult = await addRequestIdentity(payload.step_1)

            const documentResults = await Promise.all(documentPromises)

            return {
                stepOne: stepOneResult,
                documents: documentResults
            }
        },
        onSuccess: () => {
            enqueueSnackbar("Identity documents submitted successfully.", {
                variant: "success"
            })
            window.location.reload()
        },
        onError: () => {
            enqueueSnackbar("An error occurred while submitting your identity documents. Please try again.", {
                variant: "error"
            })
        }
    })

    return mutation
}
