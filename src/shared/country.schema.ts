import { z } from "zod"

export const countrySchemaBase = z.object({
    name: z
        .string()
        .trim()
        .min(1, "Country name is required."),
    alpha_2: z
        .string()
        .trim()
        .min(2, "Country alpha-2 is required."),
    alpha_3: z
        .string()
        .trim()
        .min(2, "Country alpha-3 is required."),
    flag: z
        .string()
        .optional()
        .default(""),
})

export const countrySchema = countrySchemaBase
    .transform((data) => ({
        name: data.name,
        alpha: data.alpha_2,
    }))

export type CountrySchema = z.infer<typeof countrySchema>
export type CountrySchemaBase = z.infer<typeof countrySchemaBase>