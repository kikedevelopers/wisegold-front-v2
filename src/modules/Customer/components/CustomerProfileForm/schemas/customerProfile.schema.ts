import { z } from "zod"
import prefixData from "@component/NamePrefixSearch/prefix.json"
import dayjs from "dayjs"
import { legalAge } from "@/utils/validation"
import { countrySchemaBase } from "@/shared/country.schema"

const PrefixEnum = prefixData.map((prefix) => prefix.value) as [string, ...string[]]

export const createCustomerContactSchema = () => z.object({
    country_citizenship: countrySchemaBase.nullish(),
    country_residency: countrySchemaBase.nullish(),
    state: z.any(),
    city: z.string(),
    address_1: z.string(),
    address_2: z.string(),
    zip_code: z.string(),
    mobile_phone: z.string(),
    work_phone: z.string(),
    home_phone: z.string(),
})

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
    contact: createCustomerContactSchema()
})

export type CustomerProfileProps = z.infer<ReturnType<typeof createCustomerProfileSchema>>
