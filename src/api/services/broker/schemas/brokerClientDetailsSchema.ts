import { z } from "zod"

const phoneSchema = z.object({
    alpha: z.string().optional().default(""),
    phone: z.string().optional().default(""),
})

const contactInformationSchema = z.object({
    address1: z.string().optional().default(""),
    address2: z.string().optional().or(z.literal("")).optional().default(""),
    city: z.string().optional().default(""),
    country: z.string().nullable().optional().default(""),
    country_citizenship: z.string().optional().default(""),
    country_residency: z.string().optional().default(""),
    date_birth: z.string().optional().default(""),
    first_name: z.string().optional().default(""),
    home_phone: phoneSchema.optional().default({ alpha: "", phone: "" }),
    last_name: z.string().optional().default(""),
    middle_name: z.string().nullable().or(z.literal("")).optional().default(""),
    mobile_phone: phoneSchema.optional().default({ alpha: "", phone: "" }),
    prefix: z.string().optional().default(""),
    state: z.string().optional().default(""),
    work_phone: phoneSchema.optional().default({ alpha: "", phone: "" }),
    zipcode: z.string().optional().default(""),
})

const affiliationsSchema = z.object({
    broker_dealer: z.boolean().optional().default(false),
    political_figure: z.boolean().optional().default(false),
    public_company_officer: z.boolean().optional().default(false),
})

const dataIdentitySchema = z.object({
    document_id_expiration: z.string().optional().default(""),
    document_id_number: z.string().optional().default(""),
    primary_id: z.string().optional().default(""),
    type_document_id: z.string().optional().default(""),
})

const documentIdentitySchema = z.object({
    data_identity: dataIdentitySchema.optional().default({
        document_id_expiration: "",
        document_id_number: "",
        primary_id: "",
        type_document_id: "",
    }),
    file_references: z.array(z.unknown()).optional().default([]),
})

const emailSchema = z.object({
    created_at: z.string().optional().default(""),
    email: z.string().optional().default(""),
    is_active: z.boolean().optional().default(false),
    order: z.number().optional().default(0),
    updated_at: z.string().optional().default(""),
})

const employmentSchema = z.object({
    employment_status: z.string().optional().default(""),
    employment_address1: z.string().optional().default(""),
    employment_address2: z.string().optional().default(""),
    employment_city: z.string().optional().default(""),
    employment_country: z.string().nullable().optional().default(""),
    employment_state: z.string().nullable().optional().default(""),
    employment_zipcode: z.string().optional().default(""),
    employment_business_name: z.string().optional().default(""),
    employment_business_type: z.string().optional().default(""),
    financial_information1: z.string().optional().default(""),
    financial_information2: z.string().optional().default(""),
    financial_information3: z.string().optional().default(""),
})

const investmentProfileSchema = z.object({
    investment_experience: z.string().optional().default(""),
    sources_funds: z.string().optional().default(""),
    sources_funds_other: z.string().optional().or(z.literal("")).optional().default(""),
})

const clientDataSchema = z.object({
    accounts: z.array(z.unknown()).optional().default([]),
    affiliations: affiliationsSchema.optional().default({ broker_dealer: false, political_figure: false, public_company_officer: false }),
    contact_information: contactInformationSchema.optional().default({
        address1: "",
        address2: "",
        city: "",
        country: "",
        country_citizenship: "",
        country_residency: "",
        date_birth: "",
        first_name: "",
        home_phone: { alpha: "", phone: "" },
        last_name: "",
        middle_name: "",
        mobile_phone: { alpha: "", phone: "" },
        prefix: "",
        state: "",
        work_phone: { alpha: "", phone: "" },
        zipcode: "",
    }),
    document_identity: documentIdentitySchema.optional().default({
        data_identity: {
            document_id_expiration: "",
            document_id_number: "",
            primary_id: "",
            type_document_id: "",
        },
        file_references: [],
    }),
    emails: z.array(emailSchema).optional().default([]),
    employment: employmentSchema.optional().default({
        employment_status: "",
        employment_address1: "",
        employment_address2: "",
        employment_city: "",
        employment_country: "",
        employment_state: "",
        employment_zipcode: "",
        employment_business_name: "",
        employment_business_type: "",
        financial_information1: "",
        financial_information2: "",
        financial_information3: "",
    }),
    investment_profile: investmentProfileSchema.optional().default({
        investment_experience: "",
        sources_funds: "",
        sources_funds_other: "",
    }),
    username: z.string().optional().default(""),
})

export const brokerClientDetailsResponseSchema = z.object({
    data: clientDataSchema.optional().default({
        accounts: [],
        affiliations: { broker_dealer: false, political_figure: false, public_company_officer: false },
        contact_information: {
            address1: "",
            address2: "",
            city: "",
            country: "",
            country_citizenship: "",
            country_residency: "",
            date_birth: "",
            first_name: "",
            home_phone: { alpha: "", phone: "" },
            last_name: "",
            middle_name: "",
            mobile_phone: { alpha: "", phone: "" },
            prefix: "",
            state: "",
            work_phone: { alpha: "", phone: "" },
            zipcode: "",
        },
        document_identity: {
            data_identity: {
                document_id_expiration: "",
                document_id_number: "",
                primary_id: "",
                type_document_id: "",
            },
            file_references: [],
        },
        emails: [],
        employment: {
            employment_status: "",
            employment_address1: "",
            employment_address2: "",
            employment_city: "",
            employment_country: "",
            employment_state: "",
            employment_zipcode: "",
            employment_business_name: "",
            employment_business_type: "",
            financial_information1: "",
            financial_information2: "",
            financial_information3: "",
        },
        investment_profile: {
            investment_experience: "",
            sources_funds: "",
            sources_funds_other: "",
        },
        username: "",
    }),
    errors: z.array(z.unknown()).optional().default([]),
    message: z.string().optional().default(""),
    status_code: z.number().optional().default(200),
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
    employmentBusinessName: string
    employmentBusinessType: string
    employmentAddress1: string
    employmentAddress2: string
    employmentCity: string
    employmentState: string
    employmentCountry: string
    employmentZipcode: string
    financialInformation1: string
    financialInformation2: string
    financialInformation3: string
    investmentExperience: string
    sourcesFunds: string
    sourcesFundsOther: string
}

const formatPhoneNumber = (phone: { alpha?: string; phone?: string }): string => {
    if (!phone?.alpha && !phone?.phone) return "-"
    return `(+${phone.alpha || ""}) ${phone.phone || ""}`
}

const formatSecondaryIdType = (type: string): string => {
    if (!type) return "-"
    const typeMap: Record<string, string> = {
        residence_card: "Residence Card",
        passport: "Passport",
        drivers_license: "Driver's License",
        national_id: "National ID",
    }
    return typeMap[type] || type.replace(/_/g, " ").replace(/\b\w/g, (l) => l.toUpperCase())
}

const formatDate = (dateString: string): string => {
    if (!dateString) return "-"
    return dateString.split("T")[0]
}

const formatSnakeCase = (value: string): string => {
    if (!value) return "-"
    return value.replace(/_/g, " ").replace(/\b\w/g, (l) => l.toUpperCase())
}

export const transformBrokerClientDetailsData = (
    data?: BrokerClientDetailsResponse["data"]
): BrokerClientDetailsTransformed => {
    const safeData = data || {
        accounts: [],
        affiliations: { broker_dealer: false, political_figure: false, public_company_officer: false },
        contact_information: {
            address1: "",
            address2: "",
            city: "",
            country: "",
            country_citizenship: "",
            country_residency: "",
            date_birth: "",
            first_name: "",
            home_phone: { alpha: "", phone: "" },
            last_name: "",
            middle_name: "",
            mobile_phone: { alpha: "", phone: "" },
            prefix: "",
            state: "",
            work_phone: { alpha: "", phone: "" },
            zipcode: "",
        },
        document_identity: {
            data_identity: {
                document_id_expiration: "",
                document_id_number: "",
                primary_id: "",
                type_document_id: "",
            },
            file_references: [],
        },
        emails: [],
        employment: {
            employment_status: "",
            employment_address1: "",
            employment_address2: "",
            employment_city: "",
            employment_country: "",
            employment_state: "",
            employment_zipcode: "",
            employment_business_name: "",
            employment_business_type: "",
            financial_information1: "",
            financial_information2: "",
            financial_information3: "",
        },
        investment_profile: {
            investment_experience: "",
            sources_funds: "",
            sources_funds_other: "",
        },
        username: "",
    }

    const contact = safeData.contact_information
    const identity = safeData.document_identity?.data_identity || {
        document_id_expiration: "",
        document_id_number: "",
        primary_id: "",
        type_document_id: "",
    }

    const fullName = [
        contact?.prefix,
        contact?.first_name,
        contact?.middle_name,
        contact?.last_name,
    ]
        .filter(Boolean)
        .join(" ")
        .trim() || "-"

    const physicalAddress = contact?.address1
        ? `${contact.address1}${contact.address2 ? `, ${contact.address2}` : ""}`
        : "-"

    return {
        username: safeData.username || "-",
        email: safeData.emails?.[0]?.email || "-",
        fullName,
        prefix: contact?.prefix || "-",
        firstName: contact?.first_name || "-",
        middleName: contact?.middle_name || null,
        lastName: contact?.last_name || "-",
        dateOfBirth: formatDate(contact?.date_birth || ""),
        mobilePhone: formatPhoneNumber(contact?.mobile_phone || { alpha: "", phone: "" }),
        workPhone: formatPhoneNumber(contact?.work_phone || { alpha: "", phone: "" }),
        homePhone: formatPhoneNumber(contact?.home_phone || { alpha: "", phone: "" }),
        countryOfCitizenship: contact?.country_citizenship || "-",
        countryOfResidency: contact?.country_residency || "-",
        state: contact?.state || "-",
        city: contact?.city || "-",
        physicalAddress,
        zipCode: contact?.zipcode || "-",
        sin: identity?.primary_id || "-",
        secondaryIdType: formatSecondaryIdType(identity?.type_document_id || ""),
        secondaryIdNumber: identity?.document_id_number || "-",
        secondaryIdExpiration: formatDate(identity?.document_id_expiration || ""),
        affiliations: {
            brokerDealer: safeData.affiliations?.broker_dealer || false,
            politicalFigure: safeData.affiliations?.political_figure || false,
            publicCompanyOfficer: safeData.affiliations?.public_company_officer || false,
        },
        employmentStatus: formatSnakeCase(safeData.employment?.employment_status || ""),
        employmentBusinessName: safeData.employment?.employment_business_name || "-",
        employmentBusinessType: safeData.employment?.employment_business_type || "-",
        employmentAddress1: safeData.employment?.employment_address1 || "-",
        employmentAddress2: safeData.employment?.employment_address2 || "-",
        employmentCity: safeData.employment?.employment_city || "-",
        employmentState: safeData.employment?.employment_state || "-",
        employmentCountry: safeData.employment?.employment_country || "-",
        employmentZipcode: safeData.employment?.employment_zipcode || "-",
        financialInformation1: safeData.employment?.financial_information1 || "-",
        financialInformation2: safeData.employment?.financial_information2 || "-",
        financialInformation3: safeData.employment?.financial_information3 || "-",
        investmentExperience: safeData.investment_profile?.investment_experience || "-",
        sourcesFunds: formatSnakeCase(safeData.investment_profile?.sources_funds || ""),
        sourcesFundsOther: safeData.investment_profile?.sources_funds_other || "",
    }
}
