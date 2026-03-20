import type { AccountHoldings } from "@/api/types/broker"
import type { ClosedPrices } from "@/api/types/global"

export type PriceType = "closing" | "market"
export type HoldingsReportVariant = "default" | "admin"

export type UserType = "admin" | "client" | "broker" | "agent"

export interface HoldingsReportProps {
    holdings?: AccountHoldings
    prices?: ClosedPrices
    priceType?: PriceType
    isLoading?: boolean
    variant?: HoldingsReportVariant
    adminData?: AdminHoldingsData
}

export interface HoldingRow {
    product: string
    productKey: string
    quantity: number
    price: number
    marketValue: number
}

export interface AdminHoldingRow extends HoldingRow {
    live: number
    previous: number
    change: number
    changePercent: number
}

export interface AdminMetrics {
    marketValueAccount: number
    outstandingFinancingBalance: number
    netEquityAtMarket: number
    grossMTDStorageRevenue: number
    intermediariesStorageRebates: number
    netMTDStorageRevenue: number
    grossMTDInterestRevenue: number
    intermediariesInterestRebates: number
    netMTDInterestRevenue: number
    totalMTDRevenue: number
}

export interface AdminHoldingsData {
    rows: AdminHoldingRow[]
    metrics: AdminMetrics
}
