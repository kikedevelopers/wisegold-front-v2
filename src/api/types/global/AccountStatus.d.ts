// Account General Status Types
export interface AccountStatus {
    color: string
    message: string
    status: string
}

export interface AllMetrics {
    account_status: AccountStatus
    collateral_call_level: number
    distance_to_margin_call: number
    equity_ratio: number
    excess_equity_value: number
    leverage: number
    market_value_account: number
    minimum_required_collateral: number
    net_equity_at_market: number
    outstanding_financing_balance: number
    gross_mtd_storage_revenue?: number
    intermediaries_storage_rebates?: number
    net_mtd_storage_revenue?: number
    gross_mtd_interest_revenue?: number
    intermediaries_interest_rebates?: number
    net_mtd_interest_revenue?: number
    total_mtd_revenue?: number
}

export interface Balance {
    AG: number
    AU: number
    DEBT: number
    PD: number
    PT: number
    USD: number
}

export interface GeneralStatusData {
    all_metrics: AllMetrics
    balance: Balance
}

export interface GeneralStatusApiResponse {
    data: GeneralStatusData
    errors: string[]
    message: string
    status_code: number
}

// Prices Types
export interface PriceDetail {
    Change: number
    ChangePercent: string
    ClosingTimestamp: string
    ClosingValue: number
    LiveTimestamp: string
    LiveValue: number
    PreviousTimestamp: string
    PreviousValue: number
}

export interface PricesData {
    datetime: string
    prices: {
        AG: PriceDetail
        AU: PriceDetail
        PD: PriceDetail
        PT: PriceDetail
    }
    timestamp: number
}

export interface GetPricesApiResponse {
    data: PricesData
    errors: string[]
    message: string
    status_code: number
}

// Transformed types for HoldingsReport
export interface HoldingRow {
    product: string
    productKey: "AU" | "AG" | "PT" | "PD" | "USD"
    quantity: number
    price: number
    marketValue: number
    live: number
    previous: number
    change: number
    changePercent: number
}

export interface TransformedMetrics {
    marketValueAccount: number
    outstandingFinancingBalance: number
    netEquityAtMarket: number
    excessEquityValue: number
    grossMTDStorageRevenue: number
    intermediariesStorageRebates: number
    netMTDStorageRevenue: number
    grossMTDInterestRevenue: number
    intermediariesInterestRebates: number
    netMTDInterestRevenue: number
    totalMTDRevenue: number
}

export interface PriceTimestamps {
    closingTimestamp: string
    liveTimestamp: string
    previousTimestamp: string
}

export interface HoldingsReportData {
    rows: HoldingRow[]
    metrics: TransformedMetrics
    balance: Balance
    timestamps: PriceTimestamps
}
