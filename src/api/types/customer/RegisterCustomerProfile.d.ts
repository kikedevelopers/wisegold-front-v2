import type { Response } from "../Response"

export interface RegisterCustomerProfileStepOnePayload {
    prefix: string
    first_name: string
    middle_name: string
    last_name: string
    date_birth: string
    country_citizenship: {
        name: string
        alpha: string
    }
    country_residency: {
        name: string
        alpha: string
    }
    country: string
    state: {
        name: string
        country_code: string
        code: string
    }
    city: {
        name: string
        country_code: string
        state_code: string
    }
    address1: string
    address2: string
    zipcode: string
    mobile_phone: {
        phone: string
        alpha: string
    }
    work_phone: {
        phone: string
        alpha: string
    }
    home_phone: {
        phone: string
        alpha: string
    }
}

export interface RegisterCustomerProfileStepTwoPayload {
    employment_status: string
    employment_business_name?: string
    employment_business_type?: string
    employment_country?: {
        name: string
        alpha: string
    }
    employment_state?: {
        name: string
        country_code: string
        code: string
    }
    employment_city?: {
        name: string
        country_code: string
        state_code: string
    }
    employment_address1?: string
    employment_address2?: string
    employment_zipcode?: string
    financial_information1: string
    financial_information2: string
    financial_information3: string
}

export interface RegisterCustomerProfileStepThreePayload {
    sources_funds: string
    sources_funds_other: string
    investment_experience: string[]
    broker_dealer: boolean
    political_figure: boolean
    public_company_officer: boolean
}

export type RegisterCustomerProfileStepOneResponse = Response<null>
export type RegisterCustomerProfileStepTwoResponse = Response<null>
export type RegisterCustomerProfileStepThreeResponse = Response<null>
