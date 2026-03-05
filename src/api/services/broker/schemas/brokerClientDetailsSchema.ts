import { z } from "zod"

const countrySchema = z.object({
    alpha: z.string(),
    name: z.string(),
})

const stateSchema = z.object({
    code: z.string(),
    country_code: z.string(),
    name: z.string(),
})

const citySchema = z.object({
    country_code: z.string(),
    name: z.string(),
    state_code: z.string(),
})

const phoneSchema = z.object({
    alpha: z.string(),
    phone: z.string(),
})

const contactInformationSchema = z.object({
    address1: z.string(),
    address2: z.string().optional().or(z.literal("")),
    city: citySchema,
    country: z.string(),
    country_citizenship: countrySchema,
    country_residency: countrySchema,
    date_birth: z.string(),
    first_name: z.string(),
    home_phone: phoneSchema,
    last_name: z.string(),
    middle_name: z.string().nullable().or(z.literal("")),
    mobile_phone: phoneSchema,
    prefix: z.string(),
    state: stateSchema,
    work_phone: phoneSchema,
    zipcode: z.string(),
})

const affiliationsSchema = z.object({
    broker_dealer: z.boolean(),
    political_figure: z.boolean(),
    public_company_officer: z.boolean(),
})

const dataIdentitySchema = z.object({
    document_id_expiration: z.string(),
    document_id_number: z.string(),
    primary_id: z.string(),
    type_document_id: z.string(),
})

const documentIdentitySchema = z.object({
    data_identity: dataIdentitySchema,
    file_references: z.array(z.unknown()),
})

const emailSchema = z.object({
    created_at: z.string(),
    email: z.string(),
    is_active: z.boolean(),
    order: z.number(),
    updated_at: z.string(),
})

const employmentSchema = z.object({
    employment_status: z.string(),
    financial_information1: z.string(),
    financial_information2: z.string(),
    financial_information3: z.string(),
})

const investmentProfileSchema = z.object({
    investment_experience: z.array(z.string()),
    sources_funds: z.string(),
    sources_funds_other: z.string().optional().or(z.literal("")),
})

const clientDataSchema = z.object({
    accounts: z.array(z.unknown()),
    affiliations: affiliationsSchema,
    contact_information: contactInformationSchema,
    document_identity: documentIdentitySchema,
    emails: z.array(emailSchema),
    employment: employmentSchema,
    investment_profile: investmentProfileSchema,
    username: z.string(),
})

export const brokerClientDetailsResponseSchema = z.object({
    data: clientDataSchema,
    errors: z.array(z.unknown()),
    message: z.string(),
    status_code: z.number(),
})

export type BrokerClientDetailsResponse = z.infer<typeof brokerClientDetailsResponseSchema>

export interface BrokerClientDetailsTransformed {
    username: string
    email: string
    fullName: string
    prefix: string
    firstName: string
    middleName: string | null
    lastName: string
    dateOfBirth: string
    mobilePhone: string
    workPhone: string
    homePhone: string
    countryOfCitizenship: string
    countryOfResidency: string
    state: string
    city: string
    physicalAddress: string
    zipCode: string
    sin: string
    secondaryIdType: string
    secondaryIdNumber: string
    secondaryIdExpiration: string
    affiliations: {
        brokerDealer: boolean
        politicalFigure: boolean
        publicCompanyOfficer: boolean
    }
    employmentStatus: string
    investmentExperience: string[]
    sourcesFunds: string
    sourcesFundsOther: string
}

const formatPhoneNumber = (phone: z.infer<typeof phoneSchema>): string => {
    return `(+${phone.alpha}) ${phone.phone}`
}

const formatSecondaryIdType = (type: string): string => {
    const typeMap: Record<string, string> = {
        residence_card: "Residence Card",
        passport: "Passport",
        drivers_license: "Driver's License",
        national_id: "National ID",
    }
    return typeMap[type] || type.replace(/_/g, " ").replace(/\b\w/g, (l) => l.toUpperCase())
}

export const transformBrokerClientDetailsData = (
    data: BrokerClientDetailsResponse["data"]
): BrokerClientDetailsTransformed => {
    const contact = data.contact_information
    const identity = data.document_identity.data_identity

    return {
        username: data.username,
        email: data.emails[0]?.email || "",
        fullName: `${contact.prefix} ${contact.first_name} ${contact.middle_name || ""} ${contact.last_name}`.trim(),
        prefix: contact.prefix,
        firstName: contact.first_name,
        middleName: contact.middle_name,
        lastName: contact.last_name,
        dateOfBirth: contact.date_birth.split("T")[0],
        mobilePhone: formatPhoneNumber(contact.mobile_phone),
        workPhone: formatPhoneNumber(contact.work_phone),
        homePhone: formatPhoneNumber(contact.home_phone),
        countryOfCitizenship: contact.country_citizenship.name,
        countryOfResidency: contact.country_residency.name,
        state: contact.state.name,
        city: contact.city.name,
        physicalAddress: `${contact.address1}${contact.address2 ? `, ${contact.address2}` : ""}`,
        zipCode: contact.zipcode,
        sin: identity.primary_id,
        secondaryIdType: formatSecondaryIdType(identity.type_document_id),
        secondaryIdNumber: identity.document_id_number,
        secondaryIdExpiration: identity.document_id_expiration.split("T")[0],
        affiliations: {
            brokerDealer: data.affiliations.broker_dealer,
            politicalFigure: data.affiliations.political_figure,
            publicCompanyOfficer: data.affiliations.public_company_officer,
        },
        employmentStatus: data.employment.employment_status.replace(/_/g, " ").replace(/\b\w/g, (l) => l.toUpperCase()),
        investmentExperience: data.investment_profile.investment_experience,
        sourcesFunds: data.investment_profile.sources_funds.replace(/_/g, " ").replace(/\b\w/g, (l) => l.toUpperCase()),
        sourcesFundsOther: data.investment_profile.sources_funds_other || "",
    }
}
