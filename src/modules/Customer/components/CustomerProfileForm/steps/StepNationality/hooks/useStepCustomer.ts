import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { createCustomerContactSchema } from "../../../schemas/customerProfile.schema"
import { z } from "zod"
import { useCallback } from "react"
import type { CountrySchemaBase } from "@/shared/country.schema"

const createStepNationalitySchema = () => {
    const schema = createCustomerContactSchema()
    return schema.extend({
        isResidentDifferentFromCitizen: z.boolean().default(false)
    })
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
            state: "",
            city: "",
            address_1: "",
            address_2: "",
            zip_code: "",
            home_phone: "",
            mobile_phone: "",
            work_phone: "",
        },
        mode: "onSubmit"
    })

    const country_citizenship = watch("country_citizenship")
    const isResidentDifferentFromCitizen = watch("isResidentDifferentFromCitizen")

    const handleStepSubmit = handleSubmit((data) => {
        console.log(data)
    })

    const handleSelectCountryofCitizenship = useCallback((country: CountrySchemaBase) => {
        setValue("country_citizenship", country)
        if (isResidentDifferentFromCitizen === false) {
            setValue("country_residency", country)
        }
    }, [setValue, isResidentDifferentFromCitizen])

    return {
        control,
        errors,
        handleStepSubmit,
        handleSelectCountryofCitizenship,
        country_citizenship,
        isResidentDifferentFromCitizen,
    }
}