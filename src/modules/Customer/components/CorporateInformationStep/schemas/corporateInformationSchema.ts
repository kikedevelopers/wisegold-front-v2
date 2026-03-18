import { z } from "zod"

export const corporateInformationSchema = z.object({
    date_incorporation: z.string().min(1, "Date of incorporation is required"),
    business_name: z.string().min(1, "Business name is required"),
    business_type: z.string().min(1, "Business type is required"),
    country: z.object({
        name: z.string().min(1, "Country is required"),
        alpha: z.string().min(1, "Country alpha is required"),
    }),
    province: z.object({
        name: z.string().min(1, "Province/State is required"),
        code: z.string().min(1, "Province code is required"),
    }),
    street_address: z.string().min(1, "Street address is required"),
    type_location: z.string(),
    city: z.object({
        name: z.string().min(1, "City is required"),
        country_code: z.string(),
        state_code: z.string(),
    }),
    postal_code: z.string().min(1, "Postal code is required"),
    business_phone: z.string().default(""),
})

export type CorporateInformationFormValues = z.infer<typeof corporateInformationSchema>
