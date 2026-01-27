import { useMemo } from "react"
import type { AccountHoldings } from "@/api/types/broker"
import type { ClosedPrices } from "@/api/types/global"
import type { PriceType, HoldingRow } from "../types"
import { getProductLabel } from "@/utils/products"

interface UseHoldingsDataProps {
    holdings?: AccountHoldings
    prices?: ClosedPrices
    priceType?: PriceType
}

interface UseHoldingsDataReturn {
    rows: HoldingRow[]
    metrics: {
        marketValueAccount: number
        outstandingFinancingBalance: number
        netEquityAtMarket: number
        excessEquityValue: number
    }
}

const DEFAULT_BALANCE = { AU: 0, AG: 0, PT: 0, PD: 0, USD: 0 }
const DEFAULT_METRICS = {
    marketValueAccount: 0,
    outstandingFinancingBalance: 0,
    netEquityAtMarket: 0,
    excessEquityValue: 0,
}

export const useHoldingsData = ({
    holdings,
    prices,
    priceType = "closing",
}: UseHoldingsDataProps): UseHoldingsDataReturn => {
    const rows: HoldingRow[] = useMemo(() => {
        const balance = holdings?.balance ?? DEFAULT_BALANCE
        const currentPrices = priceType === "closing" ? prices : { AU: 0, AG: 0, PT: 0, PD: 0 }

        return [
            {
                product: getProductLabel("AU"),
                productKey: "AU",
                quantity: balance.AU,
                price: currentPrices?.AU ?? 0,
                marketValue: balance.AU * (currentPrices?.AU ?? 0),
            },
            {
                product: getProductLabel("AG"),
                productKey: "AG",
                quantity: balance.AG,
                price: currentPrices?.AG ?? 0,
                marketValue: balance.AG * (currentPrices?.AG ?? 0),
            },
            {
                product: getProductLabel("PT"),
                productKey: "PT",
                quantity: balance.PT,
                price: currentPrices?.PT ?? 0,
                marketValue: balance.PT * (currentPrices?.PT ?? 0),
            },
            {
                product: getProductLabel("PD"),
                productKey: "PD",
                quantity: balance.PD,
                price: currentPrices?.PD ?? 0,
                marketValue: balance.PD * (currentPrices?.PD ?? 0),
            },
            {
                product: getProductLabel("USD"),
                productKey: "USD",
                quantity: balance.USD,
                price: 1,
                marketValue: balance.USD,
            },
        ]
    }, [holdings, prices, priceType])

    const metrics = useMemo(() => {
        return holdings?.metrics ?? DEFAULT_METRICS
    }, [holdings])

    return { rows, metrics }
}
