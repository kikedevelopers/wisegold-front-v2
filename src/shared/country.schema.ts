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


export const stateSchemaBase = z.object({
    name: z.string().trim().min(1, "State name is required."),
    country_code: z.string().trim().min(2, "Country code is required."),
    code: z.string().trim().min(1, "State code is required."),
})

export const stateSchema = stateSchemaBase.transform((data) => ({
    name: data.name,
    alpha: data.code,
    country_code: data.country_code,
}))

export type StateSchema = z.infer<typeof stateSchema>
export type StateSchemaBase = z.infer<typeof stateSchemaBase>

export const citySchemaBase = z.object({
    name: z.string().trim().min(1, "City name is required."),
    country_code: z.string().trim().min(2, "Country code is required."),
    state_code: z.string().trim().min(1, "State code is required."),
})

export type CitySchemaBase = z.infer<typeof citySchemaBase>