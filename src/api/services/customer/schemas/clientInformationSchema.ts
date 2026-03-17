import { z } from "zod"

const phoneSchema = z.object({
    alpha: z.string(),
    phone: z.string(),
})

const clientInformationDataSchema = z.object({
    address1: z.string(),
    address2: z.string(),
    city: z.string(),
    country: z.string(),
    email: z.string(),
    full_name: z.string(),
    home_phone: phoneSchema,
    mobile_phone: phoneSchema,
    referred_by: z.string(),
    state: z.string(),
    work_phone: phoneSchema,
    zipcode: z.string(),
})

export const clientInformationResponseSchema = z.object({
    data: clientInformationDataSchema,
    errors: z.array(z.unknown()),
    message: z.string(),
    status_code: z.number(),
})

export type ClientInformationResponse = z.infer<typeof clientInformationResponseSchema>

export const transformClientInformation = (data: ClientInformationResponse["data"]) => {
    return {
        full_name: data.full_name,
        email: data.email,
        phone_number: data.mobile_phone.phone,
        mobile_phone: data.mobile_phone.phone,
        work_phone: data.work_phone.phone,
        home_phone: data.home_phone.phone,
        country: data.country,
        country_resident: data.country,
        state: data.state,
        state_province: data.state,
        city: data.city,
        address: `${data.address1} ${data.address2}`.trim(),
        address1: data.address1,
        address2: data.address2,
        address_1: data.address1,
        address_2: data.address2,
        zipcode: data.zipcode,
        zip_code: data.zipcode,
        referred_by: data.referred_by,
    }
}

export type TransformedClientInformation = ReturnType<typeof transformClientInformation>
