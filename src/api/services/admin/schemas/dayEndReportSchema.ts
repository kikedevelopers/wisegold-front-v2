import { z } from "zod"

const metalDataSchema = z.object({
    fee: z.number(),
    market_value: z.number(),
    price: z.number(),
    quantity: z.number(),
    rebate: z.number(),
})

const dayEndReportItemSchema = z.object({
    _id: z.string(),
    account_id: z.string(),
    created_at: z.string(),
    balance: z.number(),
    charges: z.number(),
    credit: z.number(),
    total_storage: z.number(),
    AU: metalDataSchema,
    AG: metalDataSchema,
    PT: metalDataSchema,
    PD: metalDataSchema,
})

export const dayEndReportResponseSchema = z.object({
    data: z.array(dayEndReportItemSchema),
    errors: z.array(z.unknown()),
    message: z.string(),
    status_code: z.number(),
})

export type DayEndReportResponse = z.infer<typeof dayEndReportResponseSchema>

export interface DayEndReportRowTransformed {
    id: string
    date: string
    gold: {
        quantity: number
        price: number
        market_value: number
        fees: number
        rebate: number
    }
    silver: {
        quantity: number
        price: number
        market_value: number
        fees: number
        rebate: number
    }
    platinum: {
        quantity: number
        price: number
        market_value: number
        fees: number
        rebate: number
    }
    palladium: {
        quantity: number
        price: number
        market_value: number
        fees: number
        rebate: number
    }
    total_storage: {
        fees: number
        rebate: number
    }
    interest_charges: {
        balance: number
        charges: number
        credit: number
        rebate: number
    }
}

export const transformDayEndReportData = (
    data: DayEndReportResponse["data"]
): DayEndReportRowTransformed[] => {
    return data.map((item) => ({
        id: item._id,
        date: item.created_at.split("T")[0],
        gold: {
            quantity: item.AU.quantity,
            price: item.AU.price,
            market_value: item.AU.market_value,
            fees: item.AU.fee,
            rebate: item.AU.rebate,
        },
        silver: {
            quantity: item.AG.quantity,
            price: item.AG.price,
            market_value: item.AG.market_value,
            fees: item.AG.fee,
            rebate: item.AG.rebate,
        },
        platinum: {
            quantity: item.PT.quantity,
            price: item.PT.price,
            market_value: item.PT.market_value,
            fees: item.PT.fee,
            rebate: item.PT.rebate,
        },
        palladium: {
            quantity: item.PD.quantity,
            price: item.PD.price,
            market_value: item.PD.market_value,
            fees: item.PD.fee,
            rebate: item.PD.rebate,
        },
        total_storage: {
            fees: item.total_storage,
            rebate: 0,
        },
        interest_charges: {
            balance: item.balance,
            charges: item.charges,
            credit: item.credit,
            rebate: 0,
        },
    }))
}
