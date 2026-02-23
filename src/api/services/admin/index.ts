import api from "@/api"
import {
    listIdentityValidationResponseSchema,
    transformIdentityValidationData,
    type IdentityValidationTransformed,
} from "./schemas/listIdentityValidationSchema"

export const listIdentityValidations = async (): Promise<IdentityValidationTransformed[]> => {
    const { data } = await api.get("/admin/request/list_identity_validation")
    const parsed = listIdentityValidationResponseSchema.parse(data)
    return transformIdentityValidationData(parsed.data)
}
