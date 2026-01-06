import { useForm } from "react-hook-form"
import { z } from "zod"
import { zodResolver } from "@hookform/resolvers/zod"
import { useState } from "react"

export const useForgotPassword = () => {
    const [isLoading, setIsLoading] = useState<boolean>(false)
    const [isSuccess, setIsSuccess] = useState<boolean>(false)

    const forgotPasswordSchema = z.object({
        email: z.string().email("Invalid email format")
    })

    type ForgotPasswordSchemaType = z.infer<typeof forgotPasswordSchema>

    const {
        control,
        handleSubmit,
        formState: { errors }
    } = useForm<ForgotPasswordSchemaType>({
        resolver: zodResolver(forgotPasswordSchema),
        defaultValues: {
            email: ""
        }
    })

    const handleForgotPassword = handleSubmit(async (data) => {
        try {
            setIsLoading(true)
            console.log("ForgotPassword data:", data)

            await new Promise(resolve => setTimeout(resolve, 1500))

            localStorage.setItem("recoveryEmail", data.email)

            setIsSuccess(true)

        } catch (error) {
            console.log(error)
        } finally {
            setIsLoading(false)
        }
    })

    return {
        control,
        errors,
        handleForgotPassword,
        isLoading,
        isSuccess
    }
}
