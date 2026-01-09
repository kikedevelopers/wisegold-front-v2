import { z } from "zod"
import prefixData from "@component/NamePrefixSearch/prefix.json"
import dayjs from "dayjs"

const PrefixEnum = prefixData.map((prefix) => prefix.value) as [string, ...string[]]

export const createCustomerProfileSchema = () => z.object({
    prefix: z.enum(PrefixEnum, { error: "Please select a valid prefix." }),
    first_name: z.string().trim().min(1, "First name is required."),
    middle_name: z.string().trim().optional().default(""),
    last_name: z.string().trim().min(1, "Last name is required."),
    date_birth: z
        .string()
        .trim()
        .min(1, "Date of birth is required.")
        .refine((value) => dayjs(value).isValid(), "Invalid date format"),
    // contact: {
    //     country_citizenship
    //     country_residency
    //     country
    //     state
    //     city
    //     address1
    //     address2
    //     zipcode
    //     mobile_phone
    //     work_phone
    //     home_phone
    // }

})

export type CustomerProfileProps = z.infer<ReturnType<typeof createCustomerProfileSchema>>
