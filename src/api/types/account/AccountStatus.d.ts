import type { Response } from "../Response"

export interface AccountItem {
    id: string
    is_primary: boolean
    number: number
    stages: number[]
    status: string
    type: string
}

export type AccountStatusResponse = Response<{
    active: AccountItem[]
    pending: AccountItem[]
}>
