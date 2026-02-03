import { z } from "zod"

const phoneSchema = z.object({
    alpha: z.string().optional().default(""),
    phone: z.string().optional().default(""),
}).optional()

const locationSchema = z.object({
    country_code: z.string().optional().default(""),
    name: z.string().optional().default(""),
    state_code: z.string().optional().default(""),
}).optional()

const countrySchema = z.object({
    alpha: z.string().optional().default(""),
    name: z.string().optional().default(""),
}).optional()

const stateSchema = z.object({
    code: z.string().optional().default(""),
    country_code: z.string().optional().default(""),
    name: z.string().optional().default(""),
}).optional()

const clientDataApiSchema = z.object({
    accounts: z.array(z.any()).optional().default([]),
    affiliations: z.object({
        broker_dealer: z.boolean().optional().default(false),
        political_figure: z.boolean().optional().default(false),
        public_company_officer: z.boolean().optional().default(false),
    }).optional(),
    broker: z.string().optional().default(""),
    contact_information: z.object({
        address1: z.string().optional().default(""),
        address2: z.string().optional().default(""),
        city: locationSchema,
        country: z.string().optional().default(""),
        country_citizenship: countrySchema,
        country_residency: countrySchema,
        date_birth: z.string().optional().default(""),
        first_name: z.string().optional().default(""),
        home_phone: phoneSchema,
        last_name: z.string().optional().default(""),
        middle_name: z.string().optional().default(""),
        mobile_phone: phoneSchema,
        prefix: z.string().optional().default(""),
        state: stateSchema,
        work_phone: phoneSchema,
        zipcode: z.string().optional().default(""),
    }).optional(),
    document_identity: z.any().optional().nullable(),
    emails: z.array(z.object({
        created_at: z.string().optional(),
        email: z.string().optional().default(""),
        is_active: z.boolean().optional().default(false),
        order: z.number().optional(),
        updated_at: z.string().optional(),
    })).optional().default([]),
    employment: z.object({
        employment_address1: z.string().optional().default(""),
        employment_address2: z.string().optional().default(""),
        employment_business_name: z.string().optional().default(""),
        employment_business_type: z.string().optional().default(""),
        employment_city: locationSchema,
        employment_country: countrySchema,
        employment_state: stateSchema,
        employment_status: z.string().optional().default(""),
        employment_zipcode: z.string().optional().default(""),
        financial_information1: z.string().optional().default(""),
        financial_information2: z.string().optional().default(""),
        financial_information3: z.string().optional().default(""),
    }).optional(),
    investment_profile: z.object({
        investment_experience: z.array(z.string()).optional().default([]),
        sources_funds: z.string().optional().default(""),
        sources_funds_other: z.string().optional().default(""),
    }).optional(),
    username: z.string().optional().default(""),
})

const buildFullName = (prefix?: string, firstName?: string, middleName?: string, lastName?: string): string => {
    const parts = [prefix, firstName, middleName, lastName].filter(Boolean)
    return parts.join(" ")
}

const buildAddress = (address1?: string, address2?: string): string => {
    const parts = [address1, address2].filter(Boolean)
    return parts.join(", ")
}

const getPrimaryEmail = (emails?: Array<{ email?: string; is_active?: boolean }>): string => {
    if (!emails || emails.length === 0) return ""
    const activeEmail = emails.find(e => e.is_active)
    return activeEmail?.email || emails[0]?.email || ""
}

const getPrimaryPhone = (mobilePhone?: { phone?: string }, homePhone?: { phone?: string }, workPhone?: { phone?: string }): string => {
    return mobilePhone?.phone || homePhone?.phone || workPhone?.phone || ""
}

export const clientDataResponseSchema = clientDataApiSchema.transform((data) => {
    const contact = data.contact_information
    const employment = data.employment
    const investmentProfile = data.investment_profile
    const affiliations = data.affiliations

    return {
        full_name: buildFullName(
            contact?.prefix,
            contact?.first_name,
            contact?.middle_name,
            contact?.last_name
        ),
        email: getPrimaryEmail(data.emails),
        phone_number: getPrimaryPhone(
            contact?.mobile_phone,
            contact?.home_phone,
            contact?.work_phone
        ),
        country_resident: contact?.country_residency?.name || contact?.country || "",
        state_province: contact?.state?.name || "",
        city: contact?.city?.name || "",
        address: buildAddress(contact?.address1, contact?.address2),
        zip_code: contact?.zipcode || "",
        broker: data.broker || "",
        date_birth: contact?.date_birth || "",
        affiliations: {
            broker_dealer: affiliations?.broker_dealer || false,
            political_figure: affiliations?.political_figure || false,
            public_company_officer: affiliations?.public_company_officer || false,
        },
        employment: {
            status: employment?.employment_status || "",
            company_name: employment?.employment_business_name || "",
            company_type: employment?.employment_business_type || "",
            country: employment?.employment_country?.name || "",
            state: employment?.employment_state?.name || "",
            city: employment?.employment_city?.name || "",
            address: buildAddress(employment?.employment_address1, employment?.employment_address2),
            zip_code: employment?.employment_zipcode || "",
        },
        investment_profile: {
            experience: investmentProfile?.investment_experience || [],
            source_of_funds: investmentProfile?.sources_funds || "",
            other_source_of_funds: investmentProfile?.sources_funds_other || "",
        },
    }
})

export type ClientDataTransformed = z.infer<typeof clientDataResponseSchema>
