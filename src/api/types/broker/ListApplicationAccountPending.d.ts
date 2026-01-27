import type { Response } from "../Response"

export interface ApplicationAccountPending {
    account_id: string
    created_at: string
    number: number
    profile_application: {
        created_at: string | null
    }
    status: string
    type: string
}

export type ListApplicationAccountPendingResponse = Response<ApplicationAccountPending[]>
