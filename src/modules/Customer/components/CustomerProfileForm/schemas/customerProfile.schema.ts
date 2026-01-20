import { z, type RefinementCtx } from "zod"
import prefixData from "@component/NamePrefixSearch/prefix.json"
import dayjs from "dayjs"
import { legalAge } from "@/utils/validation"
import { citySchemaBase, countrySchemaBase, stateSchemaBase } from "@/shared/country.schema"
import { phoneNumberSchema } from "@/shared/phoneNumber.shema"
import employmentStatus from "@component/CustomerEmploymentStatus/customerEmploymentStatus.json"
import { EMPLOYMENT_STATUS_WITH_COMPANY } from "@/utils/constants"
import investmentExperience from "@/components/FinancialInfo/components/InvestmentExperience/investment_experience.json"
import sourceOfFunds from "@/components/FinancialInfo/components/SourceOfFunds/source_of_funds.json"
import annualIncome from "@/components/FinancialInfo/components/EstimatedAnnualIncome/annual_income.json"
import liquidNetWorth from "@/components/FinancialInfo/components/EstimatedLiquidNetWorth/liquid_net_worth.json"
import netWorth from "@/components/FinancialInfo/components/EstimatedNetWorth/net_worth.json"

const PrefixEnum = prefixData.map((prefix) => prefix.value) as [string, ...string[]]
const EmploymentStatusEnum = employmentStatus.map((status) => status.value) as [string, ...string[]]
const InvestmentExperienceEnum = investmentExperience.map((experience) => experience.value) as [string, ...string[]]
const SourceOfFundsEnum = sourceOfFunds.map((fund) => fund.value) as [string, ...string[]]
const AnnualIncomeEnum = annualIncome.map((income) => income.value) as [string, ...string[]]
const LiquidNetWorthEnum = liquidNetWorth.map((worth) => worth.value) as [string, ...string[]]
const NetWorthEnum = netWorth.map((worth) => worth.value) as [string, ...string[]]


//* START SECTION CONTACT CUSTOMER *//

export const createCustomerContactSchema = () => z.object({
    country_citizenship: countrySchemaBase.nullish(),
    country_residency: countrySchemaBase.nullish(),
    state_residency: stateSchemaBase.nullish(),
    city_residency: citySchemaBase.nullish(),
    address_1: z
        .string()
        .trim()
        .min(1, "Address is required."),
    address_2: z
        .string()
        .trim()
        .optional()
        .default(""),
    zip_code: z
        .string()
        .trim()
        .min(1, "Zip code is required."),
    mobile_phone: phoneNumberSchema.nullish(),
    work_phone: phoneNumberSchema.nullish(),
    home_phone: phoneNumberSchema.nullish(),
})

type CustomerContactProps = z.input<ReturnType<typeof createCustomerContactSchema>>

export const refineCustomerContactSchema = <T extends Partial<CustomerContactProps>>(data: T, ctx: RefinementCtx) => {
    const { country_citizenship, country_residency, state_residency, city_residency } = data

    if (countrySchemaBase.safeParse(country_citizenship).success === false) {
        ctx.addIssue({
            path: ["country_citizenship"],
            code: "custom",
            message: "Select a valid country of citizenship.",
        })
    }

    if (countrySchemaBase.safeParse(country_residency).success === false) {
        ctx.addIssue({
            path: ["country_residency"],
            code: "custom",
            message: "Select a valid country of residency.",
        })
    }

    if (stateSchemaBase.safeParse(state_residency).success === false) {
        ctx.addIssue({
            path: ["state_residency"],
            code: "custom",
            message: "Select a valid state of residency.",
        })
    }

    if (citySchemaBase.safeParse(city_residency).success === false) {
        ctx.addIssue({
            path: ["city_residency"],
            code: "custom",
            message: "Select a valid city of residency.",
        })
    }

}

//* END SECTION CONTACT CUSTOMER *//

//* START SECTION CUSTOMER EMPLOYMENT *//

export const createEmployingCompanyShema = () => z.object({
    name: z.string().trim().min(1, "Company name is required."),
    type: z.string().trim().min(1, "Select a valid company type."),
    country: countrySchemaBase.nullish(),
    state: stateSchemaBase.nullish(),
    city: citySchemaBase.nullish(),
    address_1: z.string().trim().min(1, "Address is required."),
    address_2: z.string().trim().optional().default(""),
    zip_code: z.string().trim().min(1, "Zip code is required."),
})

export const createCustomerEmploymentSchema = () => z.object({
    status: z.enum(EmploymentStatusEnum, { error: "Select a valid employment status." }),
    company: createEmployingCompanyShema().nullish(),
})

type CustomerEmploymentProps = z.input<ReturnType<typeof createCustomerEmploymentSchema>>

export const refineCustomerEmploymentSchema = <T extends Partial<CustomerEmploymentProps>>(data: T, ctx: RefinementCtx) => {
    const { status = "", company } = data
    const isEmployed = EMPLOYMENT_STATUS_WITH_COMPANY.includes(status)

    if (!isEmployed) return

    if (!company) {
        ctx.addIssue({
            path: ["company"],
            code: "custom",
            message: "Company information is required.",
        })
        return
    }

    if (countrySchemaBase.safeParse(company.country).success === false) {
        ctx.addIssue({
            path: ["company", "country"],
            code: "custom",
            message: "Select a valid country.",
        })
    }

    if (stateSchemaBase.safeParse(company.state).success === false) {
        ctx.addIssue({
            path: ["company", "state"],
            code: "custom",
            message: "Select a valid state.",
        })
    }

    if (citySchemaBase.safeParse(company.city).success === false) {
        ctx.addIssue({
            path: ["company", "city"],
            code: "custom",
            message: "Select a valid city.",
        })
    }
}

//* END SECTION CUSTOMER EMPLOYMENT *//

// SECTION CUSTOMER EXPERIENCE

export const createCustomerExperienceSchema = () => z.object({
    estimated_annual_income: z.enum(AnnualIncomeEnum, { error: "Select a valid annual income." }),
    estimated_liquid_net_worth: z.enum(LiquidNetWorthEnum, { error: "Select a valid liquid net worth." }),
    estimated_net_worth: z.enum(NetWorthEnum, { error: "Select a valid net worth." }),
    source_of_funds: z.enum(SourceOfFundsEnum, { error: "Select a valid source of funds." }),
    other_source_of_funds: z.string().optional().default(""),
    investment_experience: z.array(z.enum(InvestmentExperienceEnum, { error: "Select a valid investment experience." })).min(1, "Select at least one investment experience."),
})

//* END SECTION CUSTOMER EXPERIENCE *//

// SECTION CUSTOMER AFFILIATIONS

export const createCustomerAffiliationsSchema = () => z.object({
    affiliation_tier_1: z.boolean({ error: "Select a valid affiliation response." }),
    affiliation_tier_2: z.boolean({ error: "Select a valid affiliation response." }),
    affiliation_tier_3: z.boolean({ error: "Select a valid affiliation response." }),
})

//* END SECTION CUSTOMER AFFILIATIONS *//

export const createCustomerProfileSchema = () => z.object({
    prefix: z.enum(PrefixEnum, { error: "Select a valid prefix." }),
    first_name: z.string().trim().min(1, "First name is required."),
    middle_name: z.string().trim().optional().default(""),
    last_name: z.string().trim().min(1, "Last name is required."),
    date_birth: z
        .instanceof(dayjs as unknown as typeof dayjs.Dayjs)
        .refine((value) => value.isValid(), "Invalid date format")
        .refine((value) => legalAge.isValid(value.toISOString()), "You must be at least 18 years old")
        .default(legalAge.getInitialDate() as unknown as dayjs.Dayjs),
    contact: createCustomerContactSchema(),
    employment: createCustomerEmploymentSchema(),
    experience: createCustomerExperienceSchema(),
    affiliations: createCustomerAffiliationsSchema()
})

export type CustomerProfileProps = z.infer<ReturnType<typeof createCustomerProfileSchema>>

export const transformCustomerData = (data: CustomerProfileProps) => {
    return {
        step_1: {
            prefix: data.prefix,
            first_name: data.first_name,
            middle_name: data.middle_name,
            last_name: data.last_name,
            date_birth: data.date_birth.toISOString(),
            country_citizenship: {
                name: data.contact.country_citizenship?.name || "",
                alpha: data.contact.country_citizenship?.alpha_2 || "",
            },
            country_residency: {
                name: data.contact.country_residency?.name || "",
                alpha: data.contact.country_residency?.alpha_2 || "",
            },
            country: (data.contact.country_residency?.name || ""),
            state: {
                name: (data.contact.state_residency?.name || ""),
                country_code: (data.contact.state_residency?.country_code || ""),
                code: (data.contact.state_residency?.code || ""),
            },
            city: {
                name: (data.contact.city_residency?.name || ""),
                country_code: (data.contact.city_residency?.country_code || ""),
                state_code: (data.contact.city_residency?.state_code || ""),
            },
            address1: data.contact.address_1 || "",
            address2: data.contact.address_2 || "",
            zipcode: data.contact.zip_code || "",
            mobile_phone: {
                phone: data.contact.mobile_phone?.phone || "",
                alpha: data.contact.mobile_phone?.alpha || ""
            },
            work_phone: {
                phone: data.contact.work_phone?.phone || "",
                alpha: data.contact.work_phone?.alpha || ""
            },
            home_phone: {
                phone: data.contact.home_phone?.phone || "",
                alpha: data.contact.home_phone?.alpha || ""
            }
        },
        step_2: {
            employment_status: data.employment.status,
            ...(['employed', 'self-employed'].includes(data.employment.status) ? {
                employment_business_name: (data.employment.company?.name || ""),
                employment_business_type: (data.employment.company?.type || ""),
                employment_country: {
                    name: (data.employment.company?.country?.name || ""),
                    alpha: (data.employment.company?.country?.alpha_2 || ""),
                },
                employment_state: {
                    name: (data.employment.company?.state?.name || ""),
                    country_code: (data.employment.company?.state?.country_code || ""),
                    code: (data.employment.company?.state?.code || ""),
                },
                employment_city: {
                    name: (data.employment.company?.city?.name || ""),
                    country_code: (data.employment.company?.city?.country_code || ""),
                    state_code: (data.employment.company?.city?.state_code || ""),
                },
                employment_address1: (data.employment.company?.address_1 || ""),
                employment_address2: (data.employment.company?.address_2 || ""),
                employment_zipcode: (data.employment.company?.zip_code || ""),
            } : {}),
            financial_information1: data.experience.estimated_annual_income,
            financial_information2: data.experience.estimated_annual_income,
            financial_information3: data.experience.estimated_annual_income,
        },
        step_3: {
            sources_funds: data.experience.source_of_funds,
            sources_funds_other: data.experience.other_source_of_funds,
            investment_experience: data.experience.investment_experience,
            broker_dealer: data.affiliations.affiliation_tier_1,
            political_figure: data.affiliations.affiliation_tier_2,
            public_company_officer: data.affiliations.affiliation_tier_3
        }
    }
}

const alphanumericNoSpaces = z.string()
    .trim()
    .min(1, { message: "This field is required" })
    .regex(/^\S+$/, { message: "No spaces allowed" })

export const attachmentTypes = ["front_side", "back_side", "pdf"] as const
export type AttachmentType = typeof attachmentTypes[number]

export const attachmentSourceSchema = z.object({
    source: z.string(),
    name: z.string(),
    type: z.string(),
    size: z.number(),
    text_size: z.string(),
    preview: z.string(),
    attach: z.enum(attachmentTypes),
})

export type AttachmentSource = z.infer<typeof attachmentSourceSchema>

export const createIdentityDocumentSchema = () => z.object({
    primary_doc_number: alphanumericNoSpaces.refine((val) => val.length > 0, { message: "Primary ID is required" }),
    doc_type: z.object({
        prefix: z.string(),
        name: z.string(),
        value: z.string(),
    }).nullable().refine((val) => val !== null, { message: "Select a valid document type" }),
    doc_number: alphanumericNoSpaces.refine((val) => val.length > 0, { message: "Secondary ID Number is required" }),
    expired_at: z.instanceof(dayjs as unknown as typeof dayjs.Dayjs)
        .refine((value) => value.isValid(), "Invalid date format")
        .refine((value) => value.isAfter(dayjs()), "Expiration date must be in the future"),
    attachments: z.array(attachmentSourceSchema).default([]),
}).refine((data) => {
    const hasImages = data.attachments.some(a => a.attach === "front_side") &&
        data.attachments.some(a => a.attach === "back_side")
    const hasPdf = data.attachments.some(a => a.attach === "pdf")
    return hasImages || hasPdf
}, {
    message: "You must upload both front and back images, or a PDF document",
    path: ["attachments"],
})

export type IdentityDocumentSchemaType = z.infer<ReturnType<typeof createIdentityDocumentSchema>>

const extractBase64Content = (base64String: string): string => {
    const commaIndex = base64String.indexOf(",")
    return commaIndex !== -1 ? base64String.substring(commaIndex + 1) : base64String
}

const extractMimeFromBase64 = (base64String: string): string => {
    const match = base64String.match(/^data:([^;]+);base64,/)
    return match ? match[1] : ""
}

const extractFileNameWithoutExtension = (fileName: string): string => {
    const lastDotIndex = fileName.lastIndexOf(".")
    return lastDotIndex !== -1 ? fileName.substring(0, lastDotIndex) : fileName
}

const extractFileExtension = (fileName: string): string => {
    const lastDotIndex = fileName.lastIndexOf(".")
    return lastDotIndex !== -1 ? fileName.substring(lastDotIndex + 1) : ""
}

const mapAttachToFace = (attach: AttachmentType): string => {
    switch (attach) {
        case "front_side":
            return "obverse"
        case "back_side":
            return "reverse"
        case "pdf":
            return "all"
        default:
            return "all"
    }
}

interface TransformedAttachment {
    file_name: string
    file_extension: string
    mime_type: string
    type: string
    face: string
    file_base64: string
}

interface TransformedIdentityDocument {
    step_1: {
        primary_id: string
        type_document_id: {
            prefix: string
            name: string
            value: string
        } | null
        document_id_number: string
        document_id_expiration: string
    }
    step_2?: TransformedAttachment
    step_3?: TransformedAttachment
}

export const transformIdentityDocumentData = (data: IdentityDocumentSchemaType): TransformedIdentityDocument => {
    const result: TransformedIdentityDocument = {
        step_1: {
            primary_id: data.primary_doc_number,
            type_document_id: data.doc_type,
            document_id_number: data.doc_number,
            document_id_expiration: data.expired_at.toISOString(),
        },
    }

    const pdfAttachment = data.attachments.find(a => a.attach === "pdf")

    if (pdfAttachment) {
        result.step_2 = {
            file_name: extractFileNameWithoutExtension(pdfAttachment.name),
            file_extension: extractFileExtension(pdfAttachment.name),
            mime_type: extractMimeFromBase64(pdfAttachment.source),
            type: "id",
            face: mapAttachToFace(pdfAttachment.attach),
            file_base64: extractBase64Content(pdfAttachment.source),
        }
    } else {
        const frontAttachment = data.attachments.find(a => a.attach === "front_side")
        const backAttachment = data.attachments.find(a => a.attach === "back_side")

        if (frontAttachment) {
            result.step_2 = {
                file_name: extractFileNameWithoutExtension(frontAttachment.name),
                file_extension: extractFileExtension(frontAttachment.name),
                mime_type: extractMimeFromBase64(frontAttachment.source),
                type: "id",
                face: mapAttachToFace(frontAttachment.attach),
                file_base64: extractBase64Content(frontAttachment.source),
            }
        }

        if (backAttachment) {
            result.step_3 = {
                file_name: extractFileNameWithoutExtension(backAttachment.name),
                file_extension: extractFileExtension(backAttachment.name),
                mime_type: extractMimeFromBase64(backAttachment.source),
                type: "id",
                face: mapAttachToFace(backAttachment.attach),
                file_base64: extractBase64Content(backAttachment.source),
            }
        }
    }

    return result
}