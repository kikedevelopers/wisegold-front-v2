import type { AccountTypeValue } from "@/utils/account_types"

export interface AcknowledgementPDFData {
    accountType: AccountTypeValue
    accountTypeLongName: string
    accountTypeDescription: string[]
    
    clientInfo: {
        full_name: string
        email: string
        phone_number: string
        country_resident: string
        state_province: string
        city: string
        address: string
        zip_code: string
    }
    
    statements: string[]
    agreements: string[]
    
    signature: {
        name: string
        ip_address: string
        timestamp: string
    }
    
    logoUrl?: string
}

export interface SignedDocumentOutput {
    source: string
    mime_type: string
    size: number
    name: string
    ext: string
}
