import { z } from "zod"

export const tradeAssetRequestSchema = z.object({
    account_id: z.string().min(1, "Account ID is required"),
    asset: z.enum(["AU", "AG", "PT", "PD"]),
    quantity_oz: z.number().positive("Quantity must be greater than 0"),
    price_oz: z.number().positive("Price must be greater than 0"),
    price_oz_process: z.number().positive("Price must be greater than 0"),
    broker_fee_pct: z.number().min(0).max(999),
    sub_total: z.number().nonnegative(),
    broker_fee: z.number().nonnegative(),
    total: z.number().nonnegative(),
    type_transaction: z.enum(["buy", "sell"]),
})

export const tradeAssetResponseSchema = z.object({
    data: z.unknown().optional(),
    errors: z.array(z.unknown()).default([]),
    message: z.string(),
    status_code: z.number(),
})

export type TradeAssetRequest = z.infer<typeof tradeAssetRequestSchema>
export type TradeAssetResponse = z.infer<typeof tradeAssetResponseSchema>
