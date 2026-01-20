import type z from "zod"
import { createIdentityDocumentSchema } from "../../../schemas/customerProfile.schema"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { useCustomerProfileFormStore } from "../../../hooks/useCustomerProfileForm.store"

type StepIdentityDocumentsSchemaType = z.input<ReturnType<typeof createIdentityDocumentSchema>>

export const useStepIdentityDocuments = () => {
    const stepIdentityDocumentsSchema = createIdentityDocumentSchema()

    const setStepActive = useCustomerProfileFormStore((state) => state.setStepActive)

    const {
        control,
        handleSubmit,
        formState: { errors },
    } = useForm<StepIdentityDocumentsSchemaType>({
        resolver: zodResolver(stepIdentityDocumentsSchema),
        defaultValues: {
            primary_id: "",
            secondary_id_type: null,
            secondary_id_number: "",
            secondary_id_expiration: undefined,
        },
        mode: "onSubmit"
    })

    const handleStepSubmit = handleSubmit((data) => {
        console.log("Identity Documents Data:", data)
        setStepActive(7)
    })

    return {
        control,
        errors,
        handleStepSubmit,
    }
}
