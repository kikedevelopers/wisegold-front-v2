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
    files: z.array(z.unknown()),
    accountType: z.string(),
    message: z.string(),
    statusCode: z.number(),
})

export type ConfirmStageTwoResponse = z.infer<typeof confirmStageTwoResponseSchema>

export interface ConfirmStageTwoTransformed {
    files: unknown[]
    accountType: string
    message: string
    statusCode: number
}
