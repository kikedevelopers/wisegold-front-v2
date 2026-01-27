import type { Response } from "../Response"

interface AccountBalance {
    AG: number
    AU: number
    DEBT: number
    PD: number
    PT: number
    USD: number
}

interface AccountMetrics {
    collateral_call_level: number
    distance_to_margin_call: number
    equity_ratio: number
    excess_equity_value: number
    leverage: number
    market_value_account: number
    minimum_required_collateral: number
    net_equity_at_market: number
    outstanding_financing_balance: number
    account_status: {
        color: string
        message: string
        status: string
    }
}

interface GetGeneralStatusAccountsApiData {
    all_metrics: AccountMetrics
    balance: AccountBalance
}

export type GetGeneralStatusAccountsApiResponse = Response<GetGeneralStatusAccountsApiData>

export interface AccountHoldings {
    balance: {
        AU: number
        AG: number
        PT: number
        PD: number
        USD: number
    }
    metrics: {
        marketValueAccount: number
        outstandingFinancingBalance: number
        netEquityAtMarket: number
        excessEquityValue: number
    }
}
