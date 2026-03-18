import type { Response } from "../Response"

import type { CorporateInformation } from "@module/Customer/components/CustomerAcknowledgement/hooks/useCustomerAcknowledgement.store"
import type { z } from "zod"

export const confirmStageTwoPayloadSchema = z.object({
    account_id: z.string().trim().min(1, "Account ID is required"),
    ip_address: z.union([
        z.string().trim().ipv4({ message: "Invalid IP address" }),
        z.string().trim().ipv6({ message: "Invalid IP address" }),
    ]),
    signature: z.string().trim().min(1, "Signature is required"),
    files: z.array(z.string()),
    corporative_information: z.object({
        date_incorporation: z.string(),
        business_name: z.string(),
        business_type: z.string(),
        country: z.object({
            name: z.string(),
            alpha: z.string(),
        }),
        province: z.object({
            name: z.string(),
            code: z.string(),
        }),
        street_address: z.string(),
        type_location: z.string(),
        city: z.string(),
        postal_code: z.string(),
        business_phone: z.object({
            alpha: z.string(),
            phone: z.string(),
        }),
    }).optional(),
})

export interface ConfirmStageTwoPayload {
    account_id: string
    ip_address: string
    signature: string
    files: string[]
    corporative_information?: CorporateInformation
}

export type ConfirmStageTwoResponse = Response<[unknown[], string]>
