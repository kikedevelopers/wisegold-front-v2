import { z } from "zod"

const phoneSchema = z.object({
    alpha: z.string(),
    phone: z.string(),
})

const locationSchema = z.object({
    name: z.string(),
})

const clientInformationDataSchema = z.object({
    address1: z.string(),
    address2: z.string(),
    city: z.union([z.string(), locationSchema]),
    country: z.union([z.string(), locationSchema]),
    email: z.string(),
    full_name: z.string(),
    home_phone: phoneSchema,
    mobile_phone: phoneSchema,
    referred_by: z.string(),
    state: z.union([z.string(), locationSchema]),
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
    const city = typeof data.city === "string" ? data.city : data.city.name
    const country = typeof data.country === "string" ? data.country : data.country.name
    const state = typeof data.state === "string" ? data.state : data.state.name

    return {
        full_name: data.full_name,
        email: data.email,
        phone_number: data.mobile_phone.phone,
        mobile_phone: data.mobile_phone.phone,
        work_phone: data.work_phone.phone,
        home_phone: data.home_phone.phone,
        country,
        country_resident: country,
        state,
        state_province: state,
        city,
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
