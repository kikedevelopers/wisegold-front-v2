import { z } from "zod"

const phoneSchema = z.object({
    alpha: z.string(),
    phone: z.string(),
})

const contactInformationSchema = z.object({
    address1: z.string(),
    address2: z.string(),
    city: z.string(),
    country: z.string().nullable(),
    country_citizenship: z.string(),
    country_residency: z.string(),
    date_birth: z.string(),
    first_name: z.string(),
    home_phone: phoneSchema,
    last_name: z.string(),
    middle_name: z.string().nullable(),
    mobile_phone: phoneSchema,
    prefix: z.string(),
    state: z.string(),
    work_phone: phoneSchema,
    zipcode: z.string(),
})

const employmentSchema = z.object({
    employment_address1: z.string(),
    employment_address2: z.string(),
    employment_business_name: z.string(),
    employment_business_type: z.string(),
    employment_city: z.string(),
    employment_country: z.string().nullable(),
    employment_state: z.string().nullable(),
    employment_status: z.string(),
    employment_zipcode: z.string(),
    financial_information1: z.string(),
    financial_information2: z.string(),
    financial_information3: z.string(),
})

const affiliationsSchema = z.object({
    broker_dealer: z.boolean(),
    political_figure: z.boolean(),
    public_company_officer: z.boolean(),
})

const fileReferenceSchema = z.object({
    extension: z.string(),
    face: z.string(),
    file_name: z.string(),
    mime_type: z.string(),
    type: z.string(),
    url: z.string(),
})

const identityDocumentSchema = z.object({
    document_id_expiration: z.string(),
    document_id_number: z.string(),
    file_references: z.array(fileReferenceSchema),
    primary_id: z.string(),
    type_document_id: z.string(),
})

const investmentProfileSchema = z.object({
    investment_experience: z.string(),
    sources_funds: z.string(),
    sources_funds_other: z.string(),
})

const clientDataSchema = z.object({
    affiliations: affiliationsSchema,
    contact_information: contactInformationSchema,
    employment: employmentSchema,
    id: z.string(),
    identity_document: identityDocumentSchema,
    investment_profile: investmentProfileSchema,
})

const ownerSchema = z.object({
    client_data: clientDataSchema,
    email: z.string(),
    is_primary: z.boolean(),
})

const pdfApertureSchema = z.object({
    created_at: z.string(),
    extension: z.string(),
    file_name: z.string(),
    status: z.string(),
    url: z.string(),
})

const profileApplicationSchema = z.object({
    fees_charges: z.object({}).passthrough(),
    file: z.object({}).passthrough(),
})

const accountDataSchema = z.object({
    id: z.string(),
    number: z.number(),
    owners: z.array(ownerSchema),
    pdf_aperture: z.array(pdfApertureSchema),
    profile_application: profileApplicationSchema,
    status: z.string(),
    type: z.string(),
})

export const accountByIdResponseSchema = z.object({
    data: accountDataSchema,
    errors: z.array(z.unknown()),
    message: z.string(),
    status_code: z.number(),
})

export type AccountByIdResponse = z.infer<typeof accountByIdResponseSchema>

export interface PdfDocument {
    fileName: string
    extension: string
    url: string
    createdAt: string
}

export interface AccountByIdTransformed {
    accountId: string
    accountNumber: number
    accountType: string
    status: string
    owner: {
        fullName: string
        email: string
        dateOfBirth: string
        sin: string
        secondaryIdType: string
        secondaryIdNumber: string
        secondaryIdExpiration: string
        mobilePhone: string
        workPhone: string
        homePhone: string
        countryOfCitizenship: string
        countryOfResidency: string
        state: string
        city: string
        physicalAddress: string
        zipCode: string
    }
    documents: {
        acknowledgment: PdfDocument | null
        customerApplication: PdfDocument | null
    }
}

const formatPhoneNumber = (phone: z.infer<typeof phoneSchema>): string => {
    return `(+${phone.alpha}) ${phone.phone}`
}

const formatAccountType = (type: string): string => {
    return type.charAt(0).toUpperCase() + type.slice(1).replace("_", " ")
}

export const transformAccountByIdData = (
    data: AccountByIdResponse["data"]
): AccountByIdTransformed => {
    const primaryOwner = data.owners.find((owner) => owner.is_primary) || data.owners[0]
    const contact = primaryOwner.client_data.contact_information
    const identity = primaryOwner.client_data.identity_document

    const acknowledgmentFile = data.pdf_aperture.find((file) =>
        file.file_name.toLowerCase().includes("acknowledgement")
    )
    const customerAppFile = data.pdf_aperture.find((file) =>
        file.file_name.toLowerCase().includes("customeraccountapplication")
    )

    return {
        accountId: data.id,
        accountNumber: data.number,
        accountType: formatAccountType(data.type),
        status: data.status,
        owner: {
            fullName: `${contact.prefix} ${contact.first_name} ${contact.middle_name || ""} ${contact.last_name}`.trim(),
            email: primaryOwner.email,
            dateOfBirth: contact.date_birth,
            sin: identity.primary_id,
            secondaryIdType: identity.type_document_id,
            secondaryIdNumber: identity.document_id_number,
            secondaryIdExpiration: identity.document_id_expiration,
            mobilePhone: formatPhoneNumber(contact.mobile_phone),
            workPhone: formatPhoneNumber(contact.work_phone),
            homePhone: formatPhoneNumber(contact.home_phone),
            countryOfCitizenship: contact.country_citizenship,
            countryOfResidency: contact.country_residency,
            state: contact.state,
            city: contact.city,
            physicalAddress: `${contact.address1}${contact.address2 ? `, ${contact.address2}` : ""}`,
            zipCode: contact.zipcode,
        },
        documents: {
            acknowledgment: acknowledgmentFile
                ? {
                      fileName: acknowledgmentFile.file_name,
                      extension: acknowledgmentFile.extension,
                      url: acknowledgmentFile.url,
                      createdAt: acknowledgmentFile.created_at,
                  }
                : null,
            customerApplication: customerAppFile
                ? {
                      fileName: customerAppFile.file_name,
                      extension: customerAppFile.extension,
                      url: customerAppFile.url,
                      createdAt: customerAppFile.created_at,
                  }
                : null,
        },
    }
}
