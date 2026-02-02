import type z from "zod"
import { createCustomerAffiliationsSchema, createCustomerProfileSchema, transformCustomerData } from "../../../schemas/customerProfile.schema"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { useCustomerProfileFormStore } from "../../../hooks/useCustomerProfileForm.store"
import { useShallow } from "zustand/shallow"
import { useRegisterCustomerProfile } from "../../../hooks/useRegisterCustomerProfile"
import { useEffect } from "react"

const createStepAffiliationsSchema = () => {
    const schema = createCustomerAffiliationsSchema()
    return schema
}

type StepAffiliationsSchemaType = z.input<ReturnType<typeof createStepAffiliationsSchema>>

const NEXT_STEP_INDEX = 6

export const useStepAffiliants = () => {
    const stepAffiliationsSchema = createStepAffiliationsSchema()

    const { affiliations, customer_profile } = useCustomerProfileFormStore(useShallow((state) => ({
        customer_profile: state.customer_profile,
        affiliations: state.customer_profile.affiliations
    })))
    const setStepAffiliations = useCustomerProfileFormStore((state) => state.setStepAffiliations)
    const setStepActive = useCustomerProfileFormStore((state) => state.setStepActive)
    const setIsLoading = useCustomerProfileFormStore((state) => state.setIsLoading)

    const registerMutation = useRegisterCustomerProfile()

    useEffect(() => {
        setIsLoading(registerMutation.isPending)
    }, [registerMutation.isPending, setIsLoading])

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

        const updatedProfile = {
            ...customer_profile,
            affiliations: data as Parameters<typeof setStepAffiliations>[0]
        }

        const schema = createCustomerProfileSchema()
        const parseResult = schema.safeParse(updatedProfile)

        if (parseResult.success) {
            const stepsData = transformCustomerData(parseResult.data)

            registerMutation.mutate(stepsData, {
                onSuccess: () => {
                    setStepActive(NEXT_STEP_INDEX)
                }
            })
        }
    })

    return {
        control,
        hasErrors,
        errorMessage,
        handleStepSubmit,
    }
}
