import { useForm } from "react-hook-form"
import { z } from "zod"
import { zodResolver } from "@hookform/resolvers/zod"
import { useState } from "react"

export const useSignUp = () => {
    const [showSuccessMessage, setShowSuccessMessage] = useState<boolean>(false)
    const [isLoading, setIsLoading] = useState<boolean>(false)

    const signUpSchema = z.object({
        email: z.string().email("Invalid email format"),
        password: z.string().min(8, "Password must be at least 8 characters"),
        repeat_password: z.string().min(8, "Password must be at least 8 characters")
    }).refine((data) => data.password === data.repeat_password, {
        message: "Passwords do not match",
        path: ["repeat_password"]
    })

    type SignUpSchemaType = z.infer<typeof signUpSchema>

    const {
        control,
        handleSubmit,
        formState: { errors },
        watch
    } = useForm<SignUpSchemaType>({
        resolver: zodResolver(signUpSchema),
        defaultValues: {
            email: "",
            password: "",
            repeat_password: ""
        },
        mode: "onChange"
    })

    const password = watch("password")
    const repeatPassword = watch("repeat_password")

    const handleSignUp = handleSubmit(async (data) => {
        try {
            setIsLoading(true)
            console.log("SignUp data:", data)

            await new Promise(resolve => setTimeout(resolve, 1500))

            const timestamp = new Date().getTime()
            const mockUser = {
                id: `user-${timestamp}`,
                email: data.email,
                createdAt: new Date().toISOString()
            }

            localStorage.setItem("registeredUser", JSON.stringify(mockUser))

            setShowSuccessMessage(true)

        } catch (error) {
            console.log(error)
        } finally {
            setIsLoading(false)
        }
    })

    return {
        control,
        errors,
        handleSignUp,
        password,
        repeatPassword,
        showSuccessMessage,
        isLoading
    }
}
