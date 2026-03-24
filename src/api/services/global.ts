import api from ".."
import type { GetBrokerCodeBySubDomainFnResponse, GetBrokerCodeBySubDomainApiResponse } from "../types/broker"
import type {
    GetRatesApiResponse,
    ClosedPrices,
    GeneralStatusApiResponse,
    GetPricesApiResponse,
    HoldingsReportData,
    HoldingRow
} from "../types/global"

export const getBrokerCodeBySubDomain = async (): Promise<GetBrokerCodeBySubDomainFnResponse> => {
    const { data } = await api.get<GetBrokerCodeBySubDomainApiResponse>("/broker/registry")
    const brokerData = (data?.data || null)
    if (!brokerData) throw new Error("Broker instance not found")

    return {
        _id: brokerData?.id || "",
        broker_code: brokerData?.code || 0,
    }
}

export const getClosedPrices = async (): Promise<ClosedPrices> => {
    const { data } = await api.get<GetRatesApiResponse>("/admin/get_rates")
    const closedPrices = data?.data?.closed_prices || []

    const pricesMap: ClosedPrices = {
        AU: 0,
        AG: 0,
        PT: 0,
        PD: 0,
    }

    closedPrices.forEach((price) => {
        if (price.name in pricesMap) {
            pricesMap[price.name as keyof ClosedPrices] = price.value
        }
    })

    return pricesMap
}

export const getGeneralAccountStatus = async (): Promise<GeneralStatusApiResponse> => {
    const { data } = await api.get<GeneralStatusApiResponse>("/account/general_status_accounts_by_broker_session")
    return data
}

export const getLivePrices = async (): Promise<GetPricesApiResponse> => {
    const { data } = await api.get<GetPricesApiResponse>("/sesion/get_prices")
    return data
}

const PRODUCT_NAMES: Record<string, string> = {
    AU: "Gold (AU)",
    AG: "Silver (AG)",
    PT: "Platinum (PT)",
    PD: "Palladium (PD)",
    USD: "Cash (USD)",
}

export const getHoldingsReportData = async (): Promise<HoldingsReportData> => {
    const [generalStatus, livePrices] = await Promise.all([
        getGeneralAccountStatus(),
        getLivePrices(),
    ])

    const { all_metrics, balance } = generalStatus.data
    const { prices } = livePrices.data

    const rows: HoldingRow[] = []

    // Add metal holdings (AU, AG, PT, PD)
    const metals: Array<"AU" | "AG" | "PT" | "PD"> = ["AU", "AG", "PT", "PD"]
    metals.forEach((metal) => {
        const quantity = balance[metal] || 0
        const priceDetail = prices[metal]

        if (quantity > 0 || priceDetail) {
            rows.push({
                product: PRODUCT_NAMES[metal],
                productKey: metal,
                quantity,
                price: priceDetail?.ClosingValue || 0,
                marketValue: quantity * (priceDetail?.ClosingValue || 0),
                live: priceDetail?.LiveValue || 0,
                previous: priceDetail?.PreviousValue || 0,
                change: priceDetail?.Change || 0,
                changePercent: parseFloat(priceDetail?.ChangePercent || "0"),
            })
        }
    })

    // Add Cash USD
    const usdBalance = balance.USD || 0
    rows.push({
        product: PRODUCT_NAMES.USD,
        productKey: "USD",
        quantity: usdBalance,
        price: 1,
        marketValue: usdBalance,
        live: 1,
        previous: 1,
        change: 0,
        changePercent: 0,
    })

    // Extract timestamps from first available metal price (they should be the same for all)
    const firstMetal = prices.AU || prices.AG || prices.PT || prices.PD
    const timestamps = {
        closingTimestamp: firstMetal?.ClosingTimestamp || "",
        liveTimestamp: firstMetal?.LiveTimestamp || "",
        previousTimestamp: firstMetal?.PreviousTimestamp || "",
    }

    return {
        rows,
        metrics: {
            marketValueAccount: all_metrics.market_value_account,
            outstandingFinancingBalance: all_metrics.outstanding_financing_balance,
            netEquityAtMarket: all_metrics.net_equity_at_market,
            excessEquityValue: all_metrics.excess_equity_value,
            grossMTDStorageRevenue: all_metrics.gross_mtd_storage_revenue || 0,
            intermediariesStorageRebates: all_metrics.intermediaries_storage_rebates || 0,
            netMTDStorageRevenue: all_metrics.net_mtd_storage_revenue || 0,
            grossMTDInterestRevenue: all_metrics.gross_mtd_interest_revenue || 0,
            intermediariesInterestRebates: all_metrics.intermediaries_interest_rebates || 0,
            netMTDInterestRevenue: all_metrics.net_mtd_interest_revenue || 0,
            totalMTDRevenue: all_metrics.total_mtd_revenue || 0,
        },
        balance,
        timestamps,
    }
}