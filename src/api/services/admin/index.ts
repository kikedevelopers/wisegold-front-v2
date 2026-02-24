import api from "@/api"
import {
    listIdentityValidationResponseSchema,
    transformIdentityValidationData,
    type IdentityValidationTransformed,
} from "./schemas/listIdentityValidationSchema"
import {
    identityValidationByIdResponseSchema,
    transformIdentityValidationByIdData,
    type IdentityValidationByIdTransformed,
} from "./schemas/identityValidationByIdSchema"
import {
    submitIdentityValidationRequestSchema,
    submitIdentityValidationResponseSchema,
    type SubmitIdentityValidationRequest,
    type SubmitIdentityValidationResponse,
} from "./schemas/submitIdentityValidationSchema"

export const listIdentityValidations = async (): Promise<IdentityValidationTransformed[]> => {
    const { data } = await api.get("/admin/request/list_identity_validation")
    const parsed = listIdentityValidationResponseSchema.parse(data)
    return transformIdentityValidationData(parsed.data)
}

export const getIdentityValidationById = async (
    id: string
): Promise<IdentityValidationByIdTransformed> => {
    const { data } = await api.get(`/admin/request/request_identity_validation_by_id/${id}`)
    const parsed = identityValidationByIdResponseSchema.parse(data)
    return transformIdentityValidationByIdData(parsed.data)
}

export const submitIdentityValidation = async (
    payload: SubmitIdentityValidationRequest
): Promise<SubmitIdentityValidationResponse> => {
    const validatedPayload = submitIdentityValidationRequestSchema.parse(payload)
    const { data } = await api.post("/admin/request/submit_identity_validation", validatedPayload)
    return submitIdentityValidationResponseSchema.parse(data)
}
