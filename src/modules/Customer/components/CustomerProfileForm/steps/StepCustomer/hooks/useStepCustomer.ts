import { useCustomerProfileFormStore } from "../../../hooks/useCustomerProfileForm.store"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { createCustomerProfileSchema } from "../../../schemas/customerProfile.schema"
import { legalAge } from "@util/validation"
import type z from "zod"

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


export const useStepCustomer = () => {
    const customerProfile = useCustomerProfileFormStore((state) => state.customer_profile)

    const setStepCustomer = useCustomerProfileFormStore((state) => state.setStepCustomer)
    const setStepActive = useCustomerProfileFormStore((state) => state.setStepActive)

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
        setStepActive(1)
    })

    return {
        control,
        errors,
        handleStepCustomerSubmit,
    }
}