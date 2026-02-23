import type { Response } from "../Response"

export interface IdentityValidationApiItem {
    id: string
    client_name: string
    document_id_number: string
    document_type: string
    status: string
    created_at: string
    type_validation: string
    updated_at: string
    user_id: string
}

export type ListIdentityValidationApiResponse = Response<IdentityValidationApiItem[]>

export interface IdentityValidation {
    id: string
    clientName: string
    documentIdNumber: string
    documentType: string
    status: string
    createdAt: string
}
