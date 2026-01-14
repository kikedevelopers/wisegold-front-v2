import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { createCustomerContactSchema, refineCustomerContactSchema } from "../../../schemas/customerProfile.schema"
import { z } from "zod"
import { useCallback } from "react"
import type { CountrySchemaBase, StateSchemaBase } from "@/shared/country.schema"

const createStepNationalitySchema = () => {
    const schema = createCustomerContactSchema()
    return schema.omit({
        mobile_phone: true,
        work_phone: true,
        home_phone: true,
    }).extend({
        isResidentDifferentFromCitizen: z.boolean().default(false)
    })
        .superRefine(refineCustomerContactSchema)
}

type StepNationalitySchemaType = z.input<ReturnType<typeof createStepNationalitySchema>>

export const useStepNationality = () => {
    const stepNationalitySchema = createStepNationalitySchema()

    const {
        control,
        handleSubmit,
        setValue,
        watch,
        formState: { errors },
    } = useForm<StepNationalitySchemaType>({
        resolver: zodResolver(stepNationalitySchema),
        defaultValues: {
            country_citizenship: null,
            isResidentDifferentFromCitizen: false,
            country_residency: null,
            state_residency: null,
            city_residency: null,
            address_1: "",
            address_2: "",
            zip_code: "",
        },
        mode: "onSubmit"
    })

    const country_citizenship = watch("country_citizenship")
    const country_residency = watch("country_residency")
    const state_residency = watch("state_residency")
    const isResidentDifferentFromCitizen = watch("isResidentDifferentFromCitizen")

    const handleStepSubmit = handleSubmit((data) => {
        console.log(data)
    })

    const handleSelectCountryofCitizenship = useCallback((country: CountrySchemaBase) => {
        setValue("country_citizenship", country)
        if (isResidentDifferentFromCitizen === false) {
            setValue("country_residency", country)
        }
        setValue("state_residency", null)
        setValue("city_residency", null)
    }, [setValue, isResidentDifferentFromCitizen])

    const handleSelectCountryofResidency = useCallback((country: CountrySchemaBase) => {
        setValue("country_residency", country)
        setValue("state_residency", null)
        setValue("city_residency", null)
    }, [setValue])

    const handleSelectStateofResidency = useCallback((state: StateSchemaBase) => {
        setValue("state_residency", state)
        setValue("city_residency", null)
    }, [setValue])

    return {
        control,
        errors,
        handleStepSubmit,
        handleSelectCountryofCitizenship,
        handleSelectCountryofResidency,
        handleSelectStateofResidency,
        country_citizenship,
        country_residency,
        state_residency,
        isResidentDifferentFromCitizen,
    }
}