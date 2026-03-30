export interface RateItem {
    calculate: boolean
    name: string
    value: number
}

export interface RatesApiData {
    _id: string
    account_collateral_parameters: RateItem[]
    interest_rates: RateItem[]
    premium_discount_rebates: RateItem[]
}

export interface RatesApiResponse {
    data: RatesApiData
    errors: unknown[]
    message: string
    status_code: number
}

export interface TransformedRatesData {
    accountCollateralParameters: RateItem[]
    interestRates: RateItem[]
    premiumDiscountRebates: RateItem[]
}
