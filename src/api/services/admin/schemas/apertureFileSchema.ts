import { z } from "zod"

export const apertureFileRequestSchema = z.object({
    account_id: z.string(),
    url: z.string(),
})

export type ApertureFileRequest = z.infer<typeof apertureFileRequestSchema>

export const apertureFileResponseSchema = z.object({
    data: z.object({
        file_base64: z.string(),
    }),
    errors: z.array(z.unknown()),
    message: z.string(),
    status_code: z.number(),
})

export type ApertureFileResponse = z.infer<typeof apertureFileResponseSchema>

export const transformApertureFileData = (data: ApertureFileResponse): string => {
    return data.data.file_base64
}
