import type { Response } from "../Response"

export interface AddRequestIdentityPayload {
    primary_id: string
    type_document_id: string
    document_id_number: string
    document_id_expiration: string
}

export interface AddDocumentIdentificationPayload {
    file_name: string
    file_extension: string
    mime_type: string
    type: string
    face: string
    file_base64: string
}

export type AddRequestIdentityResponse = Response<null>
export type AddDocumentIdentificationResponse = Response<null>
