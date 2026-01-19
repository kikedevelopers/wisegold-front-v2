import type z from "zod"
import { createCustomerAffiliationsSchema, createCustomerProfileSchema, transformCustomerData } from "../../../schemas/customerProfile.schema"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { useCustomerProfileFormStore } from "../../../hooks/useCustomerProfileForm.store"
import { useShallow } from "zustand/shallow"
import { useCallback, useEffect } from "react"

const createStepAffiliationsSchema = () => {
    const schema = createCustomerAffiliationsSchema()
    return schema
}

type StepAffiliationsSchemaType = z.input<ReturnType<typeof createStepAffiliationsSchema>>

export const useStepAffiliants = () => {
    const stepAffiliationsSchema = createStepAffiliationsSchema()

    const { affiliations, customer_profile } = useCustomerProfileFormStore(useShallow((state) => ({
        customer_profile: state.customer_profile,
        affiliations: state.customer_profile.affiliations
    })))
    const setStepAffiliations = useCustomerProfileFormStore((state) => state.setStepAffiliations)
    const setStepActive = useCustomerProfileFormStore((state) => state.setStepActive)

    const {
        control,
        handleSubmit,
        formState: { errors },
    } = useForm<StepAffiliationsSchemaType>({
        resolver: zodResolver(stepAffiliationsSchema),
        defaultValues: {
            affiliation_tier_1: affiliations?.affiliation_tier_1,
            affiliation_tier_2: affiliations?.affiliation_tier_2,
            affiliation_tier_3: affiliations?.affiliation_tier_3,
        },
        mode: "onSubmit"
    })

    const hasErrors = Object.keys(errors).length > 0
    const errorMessage = hasErrors ? "Please answer all affiliation questions." : undefined

    const handleStepSubmit = handleSubmit((data) => {
        setStepAffiliations(data as Parameters<typeof setStepAffiliations>[0])
    })

    useEffect(() => {
        const schema = createCustomerProfileSchema()
        const { success, data } = schema.safeParse(customer_profile)
        if (success === true) {
            const steps_data = transformCustomerData(data)
            console.log(steps_data)
        }
    }, [customer_profile])

    return {
        control,
        hasErrors,
        errorMessage,
        handleStepSubmit,
    }
}
