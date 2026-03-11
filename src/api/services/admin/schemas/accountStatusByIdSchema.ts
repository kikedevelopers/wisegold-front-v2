import { z } from "zod"

const phoneSchema = z.object({
    alpha: z.string(),
    phone: z.string(),
})

const contactInformationSchema = z.object({
    address1: z.string(),
    address2: z.string(),
    city: z.string(),
    country: z.string().nullable().optional(),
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
    employment_address1: z.string().nullable(),
    employment_address2: z.string().nullable(),
    employment_business_name: z.string().nullable(),
    employment_business_type: z.string().nullable(),
    employment_city: z.string().nullable(),
    employment_country: z.string().nullable(),
    employment_state: z.string().nullable(),
    employment_status: z.string().nullable(),
    employment_zipcode: z.string().nullable(),
    financial_information1: z.string().nullable(),
    financial_information2: z.string().nullable(),
    financial_information3: z.string().nullable(),
})

const affiliationsSchema = z.object({
    broker_dealer: z.boolean(),
    political_figure: z.boolean(),
    public_company_officer: z.boolean(),
})

const documentIdentitySchema = z.object({
    document_id_expiration: z.string().nullable().optional(),
    document_id_number: z.string().nullable().optional(),
    primary_id: z.string().nullable().optional(),
    type_document_id: z.string().nullable().optional(),
})

const clientDataSchema = z.object({
    affiliations: affiliationsSchema,
    contact_information: contactInformationSchema,
    document_identity: documentIdentitySchema.optional(),
    employment: employmentSchema,
    files_references: z.array(z.unknown()),
})

const verificationStageSchema = z.object({
    date: z.string().nullable(),
    ip_address: z.string().nullable(),
    signature: z.string().nullable(),
    stage: z.number(),
})

const ownerSchema = z.object({
    client_data: clientDataSchema,
    email: z.string(),
    is_primary: z.boolean(),
    status: z.string(),
    user_id: z.string(),
    verification_stage: z.array(verificationStageSchema),
})

const documentSchema = z.object({
    by: z.string(),
    name: z.string(),
    template: z.string(),
})

const pdfApertureSchema = z.object({
    created_at: z.string(),
    extension: z.string(),
    file_name: z.string(),
    status: z.string(),
    type: z.string(),
    url: z.string(),
})

const accountStatusDataSchema = z.object({
    _id: z.string(),
    created_at: z.string(),
    documents: z.array(documentSchema),
    number: z.number(),
    owners: z.array(ownerSchema),
    pdf_aperture: z.array(pdfApertureSchema),
    profile_application: z.object({}).passthrough(),
    status: z.string(),
    type: z.string(),
})

export const accountStatusByIdResponseSchema = z.object({
    data: accountStatusDataSchema,
    errors: z.array(z.unknown()),
    message: z.string(),
    status_code: z.number(),
})

export type AccountStatusByIdResponse = z.infer<typeof accountStatusByIdResponseSchema>

export interface ApertureFile {
    fileName: string
    extension: string
    type: string
    createdAt: string
}

export interface AccountStatusTransformed {
    accountId: string
    accountNumber: number
    accountType: string
    createdAt: string
    status: string
    owner: {
        fullName: string
        email: string
        dateOfBirth: string
        address: string
        isPrimary: boolean
    }
    documents: {
        acknowledgment: ApertureFile | null
        customerApplication: ApertureFile | null
    }
    signedAcknowledgment: "OK" | "PENDING"
    signedCustomerApplication: "OK" | "PENDING"
}

export const transformAccountStatusData = (
    data: AccountStatusByIdResponse["data"]
): AccountStatusTransformed => {
    const primaryOwner = data.owners.find((owner) => owner.is_primary) || data.owners[0]

    const acknowledgmentFile = data.pdf_aperture.find((file) => file.type === "acknowledgment")
    const customerAppFile = data.pdf_aperture.find((file) => file.type === "customer_application")

    const acknowledgmentStage = primaryOwner?.verification_stage?.find((stage) => stage.stage === 1)
    const customerAppStage = primaryOwner?.verification_stage?.find((stage) => stage.stage === 2)

    return {
        accountId: data._id,
        accountNumber: data.number,
        accountType: data.type,
        createdAt: data.created_at,
        status: data.status,
        owner: {
            fullName: primaryOwner
                ? `${primaryOwner.client_data.contact_information.prefix} ${primaryOwner.client_data.contact_information.first_name} ${primaryOwner.client_data.contact_information.last_name}`
                : "",
            email: primaryOwner?.email || "",
            dateOfBirth: primaryOwner?.client_data.contact_information.date_birth || "",
            address: primaryOwner
                ? `${primaryOwner.client_data.contact_information.address1}, ${primaryOwner.client_data.contact_information.city}, ${primaryOwner.client_data.contact_information.state}`
                : "",
            isPrimary: primaryOwner?.is_primary || false,
        },
        documents: {
            acknowledgment: acknowledgmentFile
                ? {
                    fileName: acknowledgmentFile.file_name,
                    extension: acknowledgmentFile.extension,
                    type: acknowledgmentFile.type,
                    createdAt: acknowledgmentFile.created_at,
                }
                : null,
            customerApplication: customerAppFile
                ? {
                    fileName: customerAppFile.file_name,
                    extension: customerAppFile.extension,
                    type: customerAppFile.type,
                    createdAt: customerAppFile.created_at,
                }
                : null,
        },
        signedAcknowledgment: acknowledgmentStage ? "OK" : "PENDING",
        signedCustomerApplication: customerAppStage ? "OK" : "PENDING",
    }
}
