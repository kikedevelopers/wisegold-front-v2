import { z } from "zod"

const clientPhoneSchema = z.object({
    alpha: z.string(),
    phone: z.string(),
})

const clientEmailSchema = z.object({
    created_at: z.string(),
    email: z.string(),
    is_active: z.boolean(),
    order: z.number(),
    updated_at: z.string(),
})

const clientApiDataSchema = z.object({
    _id: z.string(),
    emails: z.array(clientEmailSchema),
    home_phone: z.array(clientPhoneSchema.nullable()),
    is_active: z.boolean(),
    mobile_phone: z.array(clientPhoneSchema.nullable()),
    username: z.string(),
    work_phone: z.array(clientPhoneSchema.nullable()),
})

export const listClientsResponseSchema = z.object({
    data: z.array(clientApiDataSchema),
    errors: z.unknown(),
    message: z.string(),
    status_code: z.number(),
})

const getFirstPhone = (
    mobilePhones: (z.infer<typeof clientPhoneSchema> | null)[],
    homePhones: (z.infer<typeof clientPhoneSchema> | null)[],
    workPhones: (z.infer<typeof clientPhoneSchema> | null)[]
): z.infer<typeof clientPhoneSchema> | null => {
    const mobile = mobilePhones.find((p) => p !== null)
    if (mobile) return mobile

    const home = homePhones.find((p) => p !== null)
    if (home) return home

    const work = workPhones.find((p) => p !== null)
    if (work) return work

    return null
}

export const transformClientData = (data: z.infer<typeof listClientsResponseSchema>["data"]) => {
    return data.map((client) => ({
        id: client._id,
        name: client.username || "N/A",
        email: client.emails[0]?.email ?? null,
        phone: getFirstPhone(client.mobile_phone, client.home_phone, client.work_phone),
        isActive: client.is_active,
    }))
}

export type ClientTransformed = ReturnType<typeof transformClientData>[number]
