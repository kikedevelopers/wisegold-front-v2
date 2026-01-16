import type z from "zod"
import { createCustomerEmploymentSchema, refineCustomerEmploymentSchema } from "../../../schemas/customerProfile.schema"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { useCustomerProfileFormStore } from "../../../hooks/useCustomerProfileForm.store"
import { useShallow } from "zustand/shallow"
import { useCallback } from "react"
import type { CountrySchemaBase, StateSchemaBase } from "@/shared/country.schema"
import { EMPLOYMENT_STATUS_WITH_COMPANY } from "@/utils/constants"

const createStepEmploymentSchema = () => {
    const schema = createCustomerEmploymentSchema()
        .transform((data) => {
            const isEmployed = EMPLOYMENT_STATUS_WITH_COMPANY.includes(data.status)
            return {
                ...data,
                company: isEmployed ? data.company : null,
            }
        })
        .superRefine(refineCustomerEmploymentSchema)
    return schema
}

type StepEmploymentSchemaType = z.input<ReturnType<typeof createStepEmploymentSchema>>

export const useStepEmployment = () => {
    const stepEmploymentSchema = createStepEmploymentSchema()

    const { employment_status = "", employment_company = null } = useCustomerProfileFormStore(useShallow((state) => ({
        employment_status: state.customer_profile.employment.status,
        employment_company: state.customer_profile.employment.company,
    })))
    const setStepEmployment = useCustomerProfileFormStore((state) => state.setStepEmployment)
    const setStepActive = useCustomerProfileFormStore((state) => state.setStepActive)

    const {
        control,
        handleSubmit,
        formState: { errors },
        watch,
        setValue,
    } = useForm<StepEmploymentSchemaType>({
        resolver: zodResolver(stepEmploymentSchema),
        defaultValues: {
            status: (employment_status || ""),
            company: (employment_company || null),
        },
        mode: "onSubmit"
    })

    const current_employment_status = watch("status")
    const company_country = watch("company.country")
    const company_state = watch("company.state")

    const handleSelectEmploymentStatus = useCallback((status: string) => {
        const isEmployed = EMPLOYMENT_STATUS_WITH_COMPANY.includes(status)
        setValue("status", status)
        if (!isEmployed) {
            setValue("company", null)
        }
    }, [setValue])

    const handleSelectCompanyCountry = useCallback((country: CountrySchemaBase) => {
        setValue("company.country", country)
        setValue("company.state", null)
        setValue("company.city", null)
    }, [setValue])

    const handleSelectCompanyState = useCallback((state: StateSchemaBase) => {
        setValue("company.state", state)
        setValue("company.city", null)
    }, [setValue])

    const handleStepSubmit = handleSubmit((data) => {
        setStepEmployment(data as Parameters<typeof setStepEmployment>[0])
        setStepActive(4)
    })

    return {
        control,
        errors,
        handleStepSubmit,
        current_employment_status,
        company_country,
        company_state,
        handleSelectCompanyCountry,
        handleSelectCompanyState,
        handleSelectEmploymentStatus,
    }
}