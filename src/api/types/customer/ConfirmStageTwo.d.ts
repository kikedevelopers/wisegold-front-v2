import type { Response } from "../Response"

export interface ConfirmStageTwoPayload {
    account_id: string
    ip_address: string
    signature: string
    files: string[]
}

export type ConfirmStageTwoResponse = Response<{
    success: boolean
    account_id: string
    stage: string
    message?: string
}>
