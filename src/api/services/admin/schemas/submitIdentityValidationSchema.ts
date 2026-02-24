import { z } from "zod"

export const submitIdentityValidationRequestSchema = z.object({
    request_id: z.string().min(1, "Request ID is required"),
    status: z.enum(["active", "rejected", "declined"]),
    comment: z.string().optional().default(""),
    re_open: z.boolean().optional().default(false),
})

export const submitIdentityValidationResponseSchema = z.object({
    data: z.unknown().optional(),
    errors: z.array(z.unknown()).default([]),
    message: z.string(),
    status_code: z.number(),
})

export type SubmitIdentityValidationRequest = z.infer<
    typeof submitIdentityValidationRequestSchema
>
export type SubmitIdentityValidationResponse = z.infer<
    typeof submitIdentityValidationResponseSchema
>
