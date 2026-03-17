import { z } from "zod"

const phoneSchema = z.object({
    alpha: z.string(),
    phone: z.string(),
})

const locationSchema = z.object({
    name: z.string(),
})

const addressSchema = z.object({
    address1: z.string(),
    address2: z.string(),
    city: z.string(),
    country: z.string().nullable(),
    state: z.string().nullable(),
    zip_code: z.string(),
})

const primaryContactSchema = z.object({
    email: z.array(z.string()),
    name: z.string(),
    phone_number: phoneSchema,
    title: z.string(),
})

const intermediarySchema = z.object({
    jurisdiction: z.string(),
    legal_name: z.string(),
    registration_number: z.number(),
})

const brokerInformationSchema = z.object({
    business_address: addressSchema,
    intermediary: intermediarySchema,
    primary_contact: primaryContactSchema,
})

const affiliationsSchema = z.object({
    broker_dealer: z.boolean(),
    political_figure: z.boolean(),
    public_company_officer: z.boolean(),
})

const contactInformationSchema = z.object({
    address1: z.string(),
    address2: z.string(),
    city: z.union([z.string(), locationSchema]),
    country: z.string().nullable(),
    country_citizenship: z.union([z.string(), locationSchema]),
    country_residency: z.union([z.string(), locationSchema]),
    date_birth: z.string(),
    first_name: z.string(),
    home_phone: phoneSchema,
    last_name: z.string(),
    middle_name: z.string(),
    mobile_phone: phoneSchema,
    prefix: z.string(),
    state: z.union([z.string(), locationSchema]),
    work_phone: phoneSchema,
    zipcode: z.string(),
})

const employmentSchema = z.object({
    employment_address1: z.string().optional(),
    employment_address2: z.string().optional(),
    employment_business_name: z.string().optional(),
    employment_business_type: z.string().optional(),
    employment_city: z.string().optional(),
    employment_country: z.union([z.string(), locationSchema]).nullable().optional(),
    employment_state: z.union([z.string(), locationSchema]).nullable().optional(),
    employment_status: z.string(),
    employment_zipcode: z.string().optional(),
    financial_information1: z.string(),
    financial_information2: z.string(),
    financial_information3: z.string(),
})

const identificationSchema = z.object({
    document_id_expiration: z.string(),
    document_id_number: z.string(),
    primary_id: z.string(),
    type_document_id: z.string(),
})

const investmentProfileSchema = z.object({
    investment_experience: z.union([z.string(), z.array(z.string())]),
    sources_funds: z.string(),
    sources_funds_other: z.string(),
})

const primaryOwnerSchema = z.object({
    affiliations: affiliationsSchema,
    contact_information: contactInformationSchema,
    email: z.string(),
    employment: employmentSchema,
    identification: identificationSchema,
    investment_profile: investmentProfileSchema,
})

const documentSchema = z.object({
    by: z.string(),
    name: z.string(),
    template: z.string(),
})

const accountDataSchema = z.object({
    account_number: z.number(),
    account_status: z.string(),
    broker_information: brokerInformationSchema,
    created_at: z.string(),
    documents: z.array(documentSchema),
    id: z.string(),
    primary_owner: primaryOwnerSchema,
    type: z.string(),
    user_invitations: z.array(z.unknown()),
})

export const accountStatusByIdResponseSchema = z.object({
    data: accountDataSchema,
    errors: z.array(z.unknown()),
    message: z.string(),
    status_code: z.number(),
})

export type AccountStatusByIdResponse = z.infer<typeof accountStatusByIdResponseSchema>

export const transformAccountStatusById = (data: AccountStatusByIdResponse["data"]) => {
    const owner = data.primary_owner
    const contact = owner.contact_information
    const employment = owner.employment

    const city = typeof contact.city === "string" ? contact.city : contact.city.name
    const country_citizenship = typeof contact.country_citizenship === "string" ? contact.country_citizenship : contact.country_citizenship.name
    const country_residency = typeof contact.country_residency === "string" ? contact.country_residency : contact.country_residency.name
    const state = typeof contact.state === "string" ? contact.state : contact.state.name

    const investment_experience = typeof owner.investment_profile.investment_experience === "string"
        ? owner.investment_profile.investment_experience.split(", ")
        : owner.investment_profile.investment_experience

    const singularDocuments = data.documents.filter((doc) => doc.by === "singular")
    const masterAgreementDocument = singularDocuments.length > 0 ? singularDocuments[0] : null
    const intermediaryAuthorityDocument = singularDocuments.length > 1 ? singularDocuments[1] : null
    const customerAccountSynopsis = singularDocuments.length > 2 ? singularDocuments[2] : null

    return {
        account_number: data.account_number.toString(),
        account_status: data.account_status,
        account_type: data.type,
        created_at: data.created_at,
        full_name: `${contact.prefix} ${contact.first_name} ${contact.middle_name} ${contact.last_name}`.trim(),
        prefix: contact.prefix,
        first_name: contact.first_name,
        middle_name: contact.middle_name,
        last_name: contact.last_name,
        email: owner.email,
        phone_number: contact.mobile_phone.phone,
        mobile_phone: contact.mobile_phone.phone,
        work_phone: contact.work_phone.phone,
        home_phone: contact.home_phone.phone,
        country_citizenship,
        country_residency,
        country_resident: country_residency,
        date_birth: contact.date_birth,
        state,
        state_province: state,
        city,
        address: `${contact.address1} ${contact.address2}`.trim(),
        address1: contact.address1,
        address2: contact.address2,
        address_1: contact.address1,
        address_2: contact.address2,
        zipcode: contact.zipcode,
        zip_code: contact.zipcode,
        broker: data.broker_information.intermediary.legal_name,
        affiliations: {
            broker_dealer: owner.affiliations.broker_dealer,
            political_figure: owner.affiliations.political_figure,
            public_company_officer: owner.affiliations.public_company_officer,
        },
        employment: {
            status: employment.employment_status,
            company_name: employment.employment_business_name || "",
            business_name: employment.employment_business_name || "",
            company_type: employment.employment_business_type || "",
            business_type: employment.employment_business_type || "",
            country: employment.employment_country ? (typeof employment.employment_country === "string" ? employment.employment_country : employment.employment_country.name) : "",
            state: employment.employment_state ? (typeof employment.employment_state === "string" ? employment.employment_state : employment.employment_state.name) : "",
            city: employment.employment_city || "",
            address: `${employment.employment_address1 || ""} ${employment.employment_address2 || ""}`.trim(),
            address1: employment.employment_address1 || "",
            address2: employment.employment_address2 || "",
            address_1: employment.employment_address1 || "",
            address_2: employment.employment_address2 || "",
            zip_code: employment.employment_zipcode || "",
            financial_info_1: employment.financial_information1,
            financial_info_2: employment.financial_information2,
            financial_info_3: employment.financial_information3,
        },
        investment_profile: {
            experience: investment_experience,
            source_of_funds: owner.investment_profile.sources_funds,
            other_source_of_funds: owner.investment_profile.sources_funds_other,
        },
        identification: {
            type: owner.identification.type_document_id,
            number: owner.identification.document_id_number,
            expiration: owner.identification.document_id_expiration,
            primary_id: owner.identification.primary_id,
        },
        document_identity: owner.identification,
        financial_info: {
            annual_income: employment.financial_information1,
            net_worth: employment.financial_information3,
            liquid_net_worth: employment.financial_information2,
        },
        documents: data.documents,
        master_agreement_document: masterAgreementDocument,
        intermediary_authority_document: intermediaryAuthorityDocument,
        customer_account_synopsis: customerAccountSynopsis,
        broker_information: {
            intermediary: {
                legal_name: data.broker_information.intermediary.legal_name,
                registration_number: data.broker_information.intermediary.registration_number.toString(),
                jurisdiction: data.broker_information.intermediary.jurisdiction,
            },
            primary_contact: {
                name: data.broker_information.primary_contact.name,
                title: data.broker_information.primary_contact.title,
                email: data.broker_information.primary_contact.email.join(", "),
                phone: data.broker_information.primary_contact.phone_number.phone,
            },
            business_address: {
                address1: data.broker_information.business_address.address1,
                address2: data.broker_information.business_address.address2,
                city: data.broker_information.business_address.city,
                state: data.broker_information.business_address.state || "",
                zip_code: data.broker_information.business_address.zip_code,
                country: data.broker_information.business_address.country || "",
            },
        },
    }
}

export type TransformedAccountStatusById = ReturnType<typeof transformAccountStatusById>
