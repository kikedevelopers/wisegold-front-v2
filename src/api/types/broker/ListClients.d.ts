import type { Response } from "../Response"

export interface ClientEmail {
    created_at: string
    email: string
    is_active: boolean
    order: number
    updated_at: string
}

export interface ClientPhone {
    alpha: string
    phone: string
}

export interface ClientApiData {
    _id: string
    emails: ClientEmail[]
    home_phone: (ClientPhone | null)[]
    is_active: boolean
    mobile_phone: (ClientPhone | null)[]
    username: string
    work_phone: (ClientPhone | null)[]
}

export type ListClientsApiResponse = Response<ClientApiData[]>

export interface Client {
    id: string
    name: string
    email: string | null
    phone: ClientPhone | null
    isActive: boolean
}
