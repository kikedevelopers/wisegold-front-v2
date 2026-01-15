import { z } from "zod"

export const phoneNumberSchema = z.object({
    phone: z
        .string()
        .min(1, "Phone number is required."),
    alpha: z
        .string()
        .min(2, "Country alpha-2 is required."),
    calling_code: z
        .string()
        .min(2, "Country calling code is required."),
})

export type PhoneNumberSchema = z.infer<typeof phoneNumberSchema>