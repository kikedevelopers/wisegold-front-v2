import { z } from "zod"

const phoneSchema = z.object({
    alpha: z.string(),
    phone: z.string(),
})

const phoneFieldSchema = z.union([phoneSchema, z.string(), z.null()])

const customerItemSchema = z.object({
    broker_id: z.string(),
    broker_name: z.string(),
    client_email: z.string(),
    first_name: z.string(),
    home_phone: phoneFieldSchema,
    is_validated: z.boolean(),
    last_name: z.string(),
    mobile_phone: phoneFieldSchema,
    user_id: z.string(),
    username: z.string(),
    work_phone: phoneFieldSchema,
})

export const listCustomersResponseSchema = z.object({
    data: z.array(customerItemSchema),
    errors: z.array(z.unknown()),
    message: z.string(),
    status_code: z.number(),
})

const replaceNotAvailable = (value: string): string => {
    return value === "Not available" ? "-" : value
}

const formatPhone = (phone: { alpha: string; phone: string } | string | null): string => {
    if (!phone) return "N/A"
    if (typeof phone === "string") {
        return replaceNotAvailable(phone)
    }
    return `+${phone.alpha} ${phone.phone}`
}

export const transformCustomersData = (
    data: z.infer<typeof listCustomersResponseSchema>["data"]
) => {
    return data.map((item) => ({
        id: item.user_id,
        fullName: replaceNotAvailable(item.username),
        broker: replaceNotAvailable(item.broker_name),
        status: item.is_validated ? ("Active" as const) : ("Pending" as const),
        email: replaceNotAvailable(item.client_email),
        mobilePhone: formatPhone(item.mobile_phone),
        homePhone: formatPhone(item.home_phone),
        workPhone: formatPhone(item.work_phone),
    }))
}

export type CustomerTransformed = ReturnType<typeof transformCustomersData>[number]
