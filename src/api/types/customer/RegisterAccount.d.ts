import type { Response } from "../Response"

export interface RegisterAccountPayload {
    type_user: "primary"
    account_type: "individual" | "joint" | "corporate"
    email_invitations: string[]
    corporative_information: Record<string, unknown>
    ip_address: string
    signature: string
}

export type RegisterAccountResponse = Response<{
    account_number: string
    broker_acron: string
    broker_name: string
    creation_date: string
    email: string
    id: string
    support_email: string
    user_name: string
}>
