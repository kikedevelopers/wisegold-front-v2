import type z from "zod"
import { createCustomerExperienceSchema } from "../../../schemas/customerProfile.schema"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { useCustomerProfileFormStore } from "../../../hooks/useCustomerProfileForm.store"
import { useShallow } from "zustand/shallow"

const createStepExperienceSchema = () => {
    const schema = createCustomerExperienceSchema()
    return schema
}

type StepExperienceSchemaType = z.input<ReturnType<typeof createStepExperienceSchema>>

export const useStepExperience = () => {
    const stepExperienceSchema = createStepExperienceSchema()

    const experience = useCustomerProfileFormStore(useShallow((state) => state.customer_profile.experience))
    const setStepExperience = useCustomerProfileFormStore((state) => state.setStepExperience)
    const setStepActive = useCustomerProfileFormStore((state) => state.setStepActive)

    const {
        control,
        handleSubmit,
        formState: { errors },
    } = useForm<StepExperienceSchemaType>({
        resolver: zodResolver(stepExperienceSchema),
        defaultValues: {
            estimated_annual_income: experience?.estimated_annual_income || "",
            estimated_liquid_net_worth: experience?.estimated_liquid_net_worth || "",
            estimated_net_worth: experience?.estimated_net_worth || "",
            source_of_funds: experience?.source_of_funds || "",
            other_source_of_funds: experience?.other_source_of_funds || "",
            investment_experience: experience?.investment_experience || [],
        },
        mode: "onSubmit"
    })

    const handleStepSubmit = handleSubmit((data) => {
        setStepExperience(data as Parameters<typeof setStepExperience>[0])
        setStepActive(5)
    })

    return {
        control,
        errors,
        handleStepSubmit,
    }
}