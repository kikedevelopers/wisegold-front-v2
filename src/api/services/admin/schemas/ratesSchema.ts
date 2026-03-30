import { z } from "zod"

const rateItemSchema = z.object({
    calculate: z.boolean().default(false),
    name: z.string().default(""),
    value: z.number().default(0),
})

const ratesDataSchema = z.object({
    _id: z.string().optional(),
    account_collateral_parameters: z.array(rateItemSchema).default([]),
    interest_rates: z.array(rateItemSchema).default([]),
    premium_discount_rebates: z.array(rateItemSchema).default([]),
})

export const ratesResponseSchema = z.object({
    data: ratesDataSchema,
    errors: z.array(z.unknown()).default([]),
    message: z.string().default(""),
    status_code: z.number().default(200),
})

export const transformRatesData = (data: z.infer<typeof ratesDataSchema>) => {
    return {
        accountCollateralParameters: data.account_collateral_parameters || [],
        interestRates: data.interest_rates || [],
        premiumDiscountRebates: data.premium_discount_rebates || [],
    }
}

export type RatesTransformed = ReturnType<typeof transformRatesData>
