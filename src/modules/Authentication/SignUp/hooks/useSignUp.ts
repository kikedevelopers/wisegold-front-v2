import { useForm } from "react-hook-form"
import { z } from "zod"
import { zodResolver } from "@hookform/resolvers/zod"
import { useEffect, useState } from "react"
import { createSignUpSchema, transformSignUpData } from "../schemas/signUp.schema"
import { useGetBrokerCodeBySubDomain } from "./useGetBrokerCodeBySubDomain"
import { useRegisterAsCustomerMutation } from "./useRegisterAsCustomerMutation"
import { isValidObjectId } from "@util/validation"

export const useSignUp = () => {
    const brokerData = useGetBrokerCodeBySubDomain()
    const { broker_code = "" } = (brokerData || {})
    const registerAsCustomer = useRegisterAsCustomerMutation()

    const [showSuccessMessage, setShowSuccessMessage] = useState<boolean>(false)

    const schema = createSignUpSchema()
    type SignUpSchemaType = z.infer<typeof schema>

    const {
        control,
        handleSubmit,
        formState: { errors },
        watch,
        setValue,
    } = useForm<SignUpSchemaType>({
        resolver: zodResolver(schema),
        defaultValues: {
            email: "",
            password: "",
            repeat_password: ""
        },
        mode: "onSubmit"
    })

    const password = watch("password")
    const repeatPassword = watch("repeat_password")

    const handleSignUp = handleSubmit(async (data) => {
        try {
            const payload = transformSignUpData(data)
            registerAsCustomer.mutate(payload, {
                onSuccess: (resp) => {
                    const customer_id = (resp?.data?.user_id || "")
                    if ((isValidObjectId(customer_id) === true)) {
                        setShowSuccessMessage(true)
                    }
                }
            })
        } catch (error) {
            console.log(error)
        }
    })

    useEffect(() => {
        setValue("broker_code", String(broker_code))
    }, [broker_code, setValue])

    return {
        control,
        errors,
        handleSignUp,
        password,
        repeatPassword,
        showSuccessMessage,
        isLoading: registerAsCustomer.isPending
    }
}
