import { z } from "zod"

const accountStatusSchema = z.object({
    color: z.string(),
    message: z.string(),
    status: z.string(),
})

const accountMetricsSchema = z.object({
    account_status: accountStatusSchema,
    collateral_call_level: z.number(),
    distance_to_margin_call: z.number(),
    equity_ratio: z.number(),
    excess_equity_value: z.number(),
    leverage: z.number(),
    market_value_account: z.number(),
    minimum_required_collateral: z.number(),
    net_equity_at_market: z.number(),
    outstanding_financing_balance: z.number(),
})

const lastTransactionBalanceSchema = z.object({
    AG: z.number(),
    AU: z.number(),
    DEBT: z.number(),
    PD: z.number(),
    PT: z.number(),
    USD: z.number(),
})

const simpleBalanceDataSchema = z.object({
    account_metrics: accountMetricsSchema,
    collateral_call_level: z.number(),
    last_transaction_balance: lastTransactionBalanceSchema,
    minimum_required_collateral: z.number(),
})

export const simpleBalanceByIdResponseSchema = z.object({
    data: simpleBalanceDataSchema,
    errors: z.array(z.unknown()),
    message: z.string(),
    status_code: z.number(),
})

export type SimpleBalanceByIdResponse = z.infer<typeof simpleBalanceByIdResponseSchema>

export interface SimpleBalanceTransformed {
    accountMetrics: {
        accountStatus: {
            color: string
            message: string
            status: string
        }
        collateralCallLevel: number
        distanceToMarginCall: number
        equityRatio: number
        excessEquityValue: number
        leverage: number
        marketValueAccount: number
        minimumRequiredCollateral: number
        netEquityAtMarket: number
        outstandingFinancingBalance: number
    }
    collateralCallLevel: number
    lastTransactionBalance: {
        AG: number
        AU: number
        DEBT: number
        PD: number
        PT: number
        USD: number
    }
    minimumRequiredCollateral: number
}

export const transformSimpleBalanceData = (
    data: SimpleBalanceByIdResponse["data"]
): SimpleBalanceTransformed => {
    return {
        accountMetrics: {
            accountStatus: {
                color: data.account_metrics.account_status.color,
                message: data.account_metrics.account_status.message,
                status: data.account_metrics.account_status.status,
            },
            collateralCallLevel: data.account_metrics.collateral_call_level,
            distanceToMarginCall: data.account_metrics.distance_to_margin_call,
            equityRatio: data.account_metrics.equity_ratio,
            excessEquityValue: data.account_metrics.excess_equity_value,
            leverage: data.account_metrics.leverage,
            marketValueAccount: data.account_metrics.market_value_account,
            minimumRequiredCollateral: data.account_metrics.minimum_required_collateral,
            netEquityAtMarket: data.account_metrics.net_equity_at_market,
            outstandingFinancingBalance: data.account_metrics.outstanding_financing_balance,
        },
        collateralCallLevel: data.collateral_call_level,
        lastTransactionBalance: {
            AG: data.last_transaction_balance.AG,
            AU: data.last_transaction_balance.AU,
            DEBT: data.last_transaction_balance.DEBT,
            PD: data.last_transaction_balance.PD,
            PT: data.last_transaction_balance.PT,
            USD: data.last_transaction_balance.USD,
        },
        minimumRequiredCollateral: data.minimum_required_collateral,
    }
}
