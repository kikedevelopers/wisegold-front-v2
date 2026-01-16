import { z, type RefinementCtx } from "zod"
import prefixData from "@component/NamePrefixSearch/prefix.json"
import dayjs from "dayjs"
import { legalAge } from "@/utils/validation"
import { citySchemaBase, countrySchemaBase, stateSchemaBase } from "@/shared/country.schema"
import { phoneNumberSchema } from "@/shared/phoneNumber.shema"
import employmentStatus from "@component/CustomerEmploymentStatus/customerEmploymentStatus.json"
import { EMPLOYMENT_STATUS_WITH_COMPANY } from "@/utils/constants"

const PrefixEnum = prefixData.map((prefix) => prefix.value) as [string, ...string[]]
const EmploymentStatusEnum = employmentStatus.map((status) => status.value) as [string, ...string[]]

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
    type: z.enum(["private", "public"], { error: "Select a valid company type." }),
    country: countrySchemaBase.nullish(),
    state: stateSchemaBase.nullish(),
    city: citySchemaBase.nullish(),
    address_1: z.string().trim().min(1, "Address is required."),
    address_2: z.string().trim().optional().default(""),
    zip_code: z.string().trim().min(1, "Zip code is required."),
})
    .superRefine((data, ctx) => {
        const { country, state, city } = data

        if (countrySchemaBase.safeParse(country).success === false) {
            ctx.addIssue({
                path: ["country"],
                code: "custom",
                message: "Select a valid country of residency.",
            })
        }

        if (stateSchemaBase.safeParse(state).success === false) {
            ctx.addIssue({
                path: ["state"],
                code: "custom",
                message: "Select a valid state of residency.",
            })
        }

        if (citySchemaBase.safeParse(city).success === false) {
            ctx.addIssue({
                path: ["city"],
                code: "custom",
                message: "Select a valid city of residency.",
            })
        }
    })

export const createCustomerEmploymentSchema = () => z.object({
    status: z.enum(EmploymentStatusEnum, { error: "Select a valid employment status." }),
    company: createEmployingCompanyShema().nullish(),
})

type CustomerEmploymentProps = z.input<ReturnType<typeof createCustomerEmploymentSchema>>

export const refineCustomerEmploymentSchema = <T extends Partial<CustomerEmploymentProps>>(data: T, ctx: RefinementCtx) => {
    const { status = "", company } = data
    const isEmployed = EMPLOYMENT_STATUS_WITH_COMPANY.includes(status)
    const isCompanyNull = createEmployingCompanyShema().safeParse(company).success === false

    if (isEmployed && isCompanyNull) {
        ctx.addIssue({
            path: ["company"],
            code: "custom",
            message: "Company is required.",
        })
    }
}

//* END SECTION CUSTOMER EMPLOYMENT *//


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
})

export type CustomerProfileProps = z.infer<ReturnType<typeof createCustomerProfileSchema>>
