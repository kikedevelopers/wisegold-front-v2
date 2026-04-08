import { z } from "zod"

export const fundsRequestSchema = z.object({
    amount: z.number().positive("Amount must be greater than 0"),
    account_id: z.string().min(1, "Account ID is required"),
})

export const fundsResponseSchema = z.object({
    data: z.unknown().optional(),
    errors: z.array(z.unknown()).default([]),
    message: z.string(),
    status_code: z.number(),
})

export type FundsRequest = z.infer<typeof fundsRequestSchema>
export type FundsResponse = z.infer<typeof fundsResponseSchema>
