import { z } from "zod"

const phoneSchema = z.object({
    alpha: z.string().optional().default(""),
    phone: z.string().optional().default(""),
}).passthrough()

const metalHoldingSchema = z.object({
    symbol: z.string().optional().default(""),
    total_ounces: z.number().optional().default(0),
}).passthrough()

const accountSchema = z.object({
    account_id: z.string(),
    account_number: z.coerce.string().optional().default(""),
    account_type: z.string().optional().default(""),
    metal_holdings: z.array(metalHoldingSchema).optional().default([]),
}).passthrough()

const affiliationsSchema = z.object({
    broker_dealer: z.boolean().optional().default(false),
    political_figure: z.boolean().optional().default(false),
    public_company_officer: z.boolean().optional().default(false),
}).passthrough()

const contactInformationSchema = z.object({
    address1: z.string().optional().default(""),
    address2: z.string().optional().default(""),
    city: z.string().optional().default(""),
    country: z.string().nullable().optional(),
    country_citizenship: z.string().optional().default(""),
    country_residency: z.string().optional().default(""),
    date_birth: z.string().optional().default(""),
    first_name: z.string().optional().default(""),
    home_phone: phoneSchema.optional().nullable(),
    last_name: z.string().optional().default(""),
    middle_name: z.string().optional().default(""),
    mobile_phone: phoneSchema.optional().nullable(),
    prefix: z.string().optional().default(""),
    state: z.string().optional().default(""),
    work_phone: phoneSchema.optional().nullable(),
    zipcode: z.string().optional().default(""),
}).passthrough()

const emailSchema = z.object({
    created_at: z.string().optional().default(""),
    email: z.string(),
    is_active: z.boolean().optional().default(false),
    type: z.string().optional().default(""),
    updated_at: z.string().optional().default(""),
}).passthrough()

const clientDetailsDataSchema = z.object({
    accounts: z.array(accountSchema).optional().default([]),
    affiliations: affiliationsSchema.optional().default({ broker_dealer: false, political_figure: false, public_company_officer: false }),
    contact_information: contactInformationSchema,
    emails: z.array(emailSchema).optional().default([]),
    username: z.string().optional().default(""),
}).passthrough()

export const clientDetailsByIdResponseSchema = z.object({
    data: clientDetailsDataSchema,
    errors: z.array(z.unknown()).optional().default([]),
    message: z.string().optional().default(""),
    status_code: z.number().optional().default(200),
})

export const transformClientDetailsData = (
    data: z.infer<typeof clientDetailsByIdResponseSchema>["data"]
) => {
    return {
        accounts: data.accounts.map((account) => ({
            account_id: account.account_id,
            account_number: account.account_number,
            account_type: account.account_type,
            metal_holdings: account.metal_holdings.map((holding) => ({
                symbol: holding.symbol,
                total_ounces: holding.total_ounces,
            })),
        })),
        affiliations: {
            broker_dealer: data.affiliations.broker_dealer,
            political_figure: data.affiliations.political_figure,
            public_company_officer: data.affiliations.public_company_officer,
        },
        contact_information: {
            address1: data.contact_information.address1,
            address2: data.contact_information.address2,
            city: data.contact_information.city,
            country: data.contact_information.country,
            country_citizenship: data.contact_information.country_citizenship,
            country_residency: data.contact_information.country_residency,
            date_birth: data.contact_information.date_birth,
            first_name: data.contact_information.first_name,
            home_phone: data.contact_information.home_phone,
            last_name: data.contact_information.last_name,
            middle_name: data.contact_information.middle_name,
            mobile_phone: data.contact_information.mobile_phone,
            prefix: data.contact_information.prefix,
            state: data.contact_information.state,
            work_phone: data.contact_information.work_phone,
            zipcode: data.contact_information.zipcode,
        },
        emails: data.emails.map((email) => ({
            created_at: email.created_at,
            email: email.email,
            is_active: email.is_active,
            type: email.type,
            updated_at: email.updated_at,
        })),
        username: data.username,
    }
}

export type ClientDetailsTransformed = ReturnType<typeof transformClientDetailsData>
