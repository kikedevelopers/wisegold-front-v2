import type { Response } from "../Response"

export interface StatementsAgreementsData {
    agreements: string[]
    statesments: string[]
}

export type GetStatementsAgreementsResponse = Response<StatementsAgreementsData>
