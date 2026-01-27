import type { AccountHoldings } from "@/api/types/broker"
import type { ClosedPrices } from "@/api/types/global"

export type PriceType = "closing" | "market"

export interface HoldingsReportProps {
    holdings?: AccountHoldings
    prices?: ClosedPrices
    priceType?: PriceType
    isLoading?: boolean
}

export interface HoldingRow {
    product: string
    productKey: string
    quantity: number
    price: number
    marketValue: number
}
