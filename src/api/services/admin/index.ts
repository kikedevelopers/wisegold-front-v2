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
