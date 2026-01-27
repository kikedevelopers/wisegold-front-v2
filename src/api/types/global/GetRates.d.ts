import type { Response } from "../Response"

interface ClosedPrice {
    calculate: boolean
    name: string
    value: number
}

interface GetRatesApiData {
    _id: string
    account_collateral_parameters: Array<{
        calculate: boolean
        name: string
        value: number
    }>
    closed_prices: ClosedPrice[]
    created_by: {
        created_at: string
        name: string
        user_id: string
    }
}

export type GetRatesApiResponse = Response<GetRatesApiData>

export interface ClosedPrices {
    AU: number
    AG: number
    PT: number
    PD: number
}
