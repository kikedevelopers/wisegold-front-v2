import { z } from "zod"

const identityValidationItemSchema = z.object({
    id: z.string(),
    client_name: z.string(),
    document_id_number: z.string(),
    document_type: z.string(),
    status: z.string(),
    created_at: z.string(),
    type_validation: z.string(),
    updated_at: z.string(),
    user_id: z.string(),
})

export const listIdentityValidationResponseSchema = z.object({
    data: z.array(identityValidationItemSchema),
    errors: z.unknown(),
    message: z.string(),
    status_code: z.number(),
})

export const transformIdentityValidationData = (
    data: z.infer<typeof listIdentityValidationResponseSchema>["data"]
) => {
    return data.map((item) => ({
        id: item.id,
        clientName: item.client_name,
        documentIdNumber: item.document_id_number,
        documentType: item.document_type,
        status: item.status,
        createdAt: item.created_at,
    }))
}

export type IdentityValidationTransformed = ReturnType<typeof transformIdentityValidationData>[number]
