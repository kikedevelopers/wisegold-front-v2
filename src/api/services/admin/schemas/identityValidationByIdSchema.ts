import { z } from "zod"
import dayjs from "dayjs"

const mediaItemSchema = z.object({
    base64: z.string(),
    created_at: z.string(),
    face: z.string(),
    file_extension: z.string(),
    file_name: z.string(),
    mime_type: z.string(),
    type: z.string(),
    updated_at: z.string(),
    url: z.string(),
})

const identityValidationDataSchema = z.object({
    country_expedition: z.string(),
    country_residence: z.string(),
    date_birth: z.string(),
    document_id_expiration: z.string(),
    document_id_number: z.string(),
    media: z.array(mediaItemSchema),
    name: z.string(),
    primary_id: z.string(),
    type_document_id: z.string(),
})

export const identityValidationByIdResponseSchema = z.object({
    data: identityValidationDataSchema,
    errors: z.array(z.unknown()).default([]),
    message: z.string(),
    status_code: z.number(),
})

export const transformIdentityValidationByIdData = (
    data: z.infer<typeof identityValidationByIdResponseSchema>["data"]
) => {
    const formatDate = (dateString: string): string => {
        return dayjs(dateString).format("YYYY-MM-DD")
    }

    const formatDocumentType = (type: string): string => {
        return type
            .split("_")
            .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
            .join(" ")
    }

    const getObverseImage = (): string | null => {
        const obverseMedia = data.media.find((m) => m.face === "obverse")
        return obverseMedia?.base64 ?? null
    }

    const getReverseImage = (): string | null => {
        const reverseMedia = data.media.find((m) => m.face === "reverse")
        return reverseMedia?.base64 ?? null
    }

    return {
        accountOwner: data.name,
        accountType: "Individual Account",
        accountNumber: data.primary_id,
        dateOfBirth: formatDate(data.date_birth),
        documentIdNumber: data.document_id_number,
        documentType: formatDocumentType(data.type_document_id),
        documentExpiration: formatDate(data.document_id_expiration),
        countryExpedition: data.country_expedition,
        countryResidence: data.country_residence,
        obverseImage: getObverseImage(),
        reverseImage: getReverseImage(),
    }
}

export type IdentityValidationByIdTransformed = ReturnType<
    typeof transformIdentityValidationByIdData
>
