import type z from "zod"
import { createCustomerEmploymentSchema } from "../../../schemas/customerProfile.schema"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { useCustomerProfileFormStore } from "../../../hooks/useCustomerProfileForm.store"
import { useShallow } from "zustand/shallow"

const createStepEmploymentSchema = () => {
    const schema = createCustomerEmploymentSchema()
    return schema
}

type StepEmploymentSchemaType = z.input<ReturnType<typeof createStepEmploymentSchema>>


export const useStepEmployment = () => {
    const stepEmploymentSchema = createStepEmploymentSchema()

    const { employment_status = "", employment_company = null } = useCustomerProfileFormStore(useShallow((state) => ({
        employment_status: state.customer_profile.employment.status,
        employment_company: state.customer_profile.employment.company,
    })))
    // const setStepPhone = useCustomerProfileFormStore((state) => state.setStepPhone)
    // const setStepActive = useCustomerProfileFormStore((state) => state.setStepActive)

    const {
        control,
        handleSubmit,
        formState: { errors },
        watch,
    } = useForm<StepEmploymentSchemaType>({
        resolver: zodResolver(stepEmploymentSchema),
        defaultValues: {
            status: (employment_status || ""),
            company: (employment_company || null),
        },
        mode: "onSubmit"
    })

    const current_employment_status = watch("status")

    const handleStepSubmit = handleSubmit((data) => {
        console.log(data)
    })

    return {
        control,
        errors,
        handleStepSubmit,
        current_employment_status,
    }
}