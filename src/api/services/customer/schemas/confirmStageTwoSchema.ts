import { z } from "zod"

export const confirmStageTwoPayloadSchema = z.object({
    account_id: z.string().trim().min(1, "Account ID is required"),
    ip_address: z.union([
        z.string().trim().ipv4({ message: "Invalid IP address" }),
        z.string().trim().ipv6({ message: "Invalid IP address" }),
    ]),
    signature: z.string().trim().min(1, "Signature is required"),
    files: z.array(z.string()),
})

export type ConfirmStageTwoPayloadSchema = z.infer<typeof confirmStageTwoPayloadSchema>

export const confirmStageTwoResponseSchema = z.object({
    data: z.object({
        success: z.boolean(),
        account_id: z.string(),
        stage: z.string(),
        message: z.string().optional(),
    }),
    errors: z.array(z.unknown()),
    message: z.string(),
    status_code: z.number(),
})

export type ConfirmStageTwoResponse = z.infer<typeof confirmStageTwoResponseSchema>

export interface ConfirmStageTwoTransformed {
    success: boolean
    accountId: string
    stage: string
    message?: string
}

export const transformConfirmStageTwoData = (
    data: ConfirmStageTwoResponse["data"]
): ConfirmStageTwoTransformed => ({
    success: data.success,
    accountId: data.account_id,
    stage: data.stage,
    message: data.message,
})
