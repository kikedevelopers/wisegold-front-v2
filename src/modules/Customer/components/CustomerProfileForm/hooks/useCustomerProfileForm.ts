import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { z } from "zod"
import { createCustomerProfileSchema } from "../schemas/customerProfile.schema"
import { useCustomerProfileFormStore } from "./useCustomerProfileForm.store"
import { legalAge } from "@util/validation"

const createStepCustomerSchema = () => {
    const schema = createCustomerProfileSchema()
    return schema.pick({
        prefix: true,
        first_name: true,
        middle_name: true,
        last_name: true,
        date_birth: true,
    })
}

type StepCustomerSchemaType = z.input<ReturnType<typeof createStepCustomerSchema>>

export const useCustomerProfileForm = () => {
    const customerProfile = useCustomerProfileFormStore((state) => state.customer_profile)
    const setStepCustomer = useCustomerProfileFormStore((state) => state.setStepCustomer)
    const setStepActive = useCustomerProfileFormStore((state) => state.setStepActive)
    const stepActive = useCustomerProfileFormStore((state) => state.step_config.step_active)

    const stepCustomerSchema = createStepCustomerSchema()

    const {
        control,
        handleSubmit,
        formState: { errors },
    } = useForm<StepCustomerSchemaType>({
        resolver: zodResolver(stepCustomerSchema),
        defaultValues: {
            prefix: customerProfile.prefix || "",
            first_name: customerProfile.first_name || "",
            middle_name: customerProfile.middle_name || "",
            last_name: customerProfile.last_name || "",
            date_birth: customerProfile.date_birth || legalAge.getInitialDate() as unknown as string,
        },
        mode: "onSubmit"
    })

    const handleStepCustomerSubmit = handleSubmit((data) => {
        setStepCustomer({
            prefix: data.prefix,
            first_name: data.first_name,
            middle_name: data.middle_name ?? "",
            last_name: data.last_name,
            date_birth: data.date_birth ?? legalAge.getInitialDate(),
        })
        setStepActive(stepActive + 1)
    })

    return {
        control,
        errors,
        handleStepCustomerSubmit,
        stepActive,
    }
}