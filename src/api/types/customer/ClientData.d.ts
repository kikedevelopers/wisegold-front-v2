import type { Response } from "../Response"

export interface ClientDataApiResponse {
    accounts?: unknown[]
    affiliations?: {
        broker_dealer?: boolean
        political_figure?: boolean
        public_company_officer?: boolean
    }
    broker?: string
    contact_information?: {
        address1?: string
        address2?: string
        city?: {
            country_code?: string
            name?: string
            state_code?: string
        }
        country?: string
        country_citizenship?: {
            alpha?: string
            name?: string
        }
        country_residency?: {
            alpha?: string
            name?: string
        }
        date_birth?: string
        first_name?: string
        home_phone?: {
            alpha?: string
            phone?: string
        }
        last_name?: string
        middle_name?: string
        mobile_phone?: {
            alpha?: string
            phone?: string
        }
        prefix?: string
        state?: {
            code?: string
            country_code?: string
            name?: string
        }
        work_phone?: {
            alpha?: string
            phone?: string
        }
        zipcode?: string
    }
    document_identity?: unknown
    emails?: Array<{
        created_at?: string
        email?: string
        is_active?: boolean
        order?: number
        updated_at?: string
    }>
    employment?: {
        employment_address1?: string
        employment_address2?: string
        employment_business_name?: string
        employment_business_type?: string
        employment_city?: {
            country_code?: string
            name?: string
            state_code?: string
        }
        employment_country?: {
            alpha?: string
            name?: string
        }
        employment_state?: {
            code?: string
            country_code?: string
            name?: string
        }
        employment_status?: string
        employment_zipcode?: string
        financial_information1?: string
        financial_information2?: string
        financial_information3?: string
    }
    investment_profile?: {
        investment_experience?: string[]
        sources_funds?: string
        sources_funds_other?: string
    }
    username?: string
}

export interface ClientDataTransformed {
    full_name: string
    email: string
    phone_number: string
    country_resident: string
    state_province: string
    city: string
    address: string
    zip_code: string
    broker: string
    date_birth: string
    affiliations: {
        broker_dealer: boolean
        political_figure: boolean
        public_company_officer: boolean
    }
    employment: {
        status: string
        company_name: string
        company_type: string
        country: string
        state: string
        city: string
        address: string
        zip_code: string
    }
    investment_profile: {
        experience: string[]
        source_of_funds: string
        other_source_of_funds: string
    }
}

export type GetClientDataResponse = Response<ClientDataApiResponse>
