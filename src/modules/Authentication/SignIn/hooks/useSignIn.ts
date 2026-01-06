import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useCallback, useLayoutEffect, useRef, useState } from "react";

export const useSignIn = () => {
    const credentialSchema = z.object({
        email: z.string().email("Invalid email format"),
        password: z.string().min(8, "Password must be at least 8 characters")
    })

    type CredentialSchemaType = z.infer<typeof credentialSchema>
    const [rememberAccount, setRememberAccount] = useState<{ email: string, createdAt: string } | undefined>(undefined)

    const hasRememberAccount = useRef<boolean>(false)

    const {
        control,
        handleSubmit,
        formState: { errors },
        setValue,
    } = useForm<CredentialSchemaType>({
        resolver: zodResolver(credentialSchema),
        defaultValues: {
            email: "",
            password: ""
        }
    })

    const reviewRememberedAccount = useCallback(async () => {
        const mockRememberAccount = localStorage.getItem("rememberAccount")
        if (mockRememberAccount) {
            const parsedAccount = JSON.parse(mockRememberAccount)
            const { success } = credentialSchema.pick({ email: true }).safeParse({ email: parsedAccount?.email })

            if (success === true) {
                setRememberAccount(parsedAccount as { email: string, createdAt: string })
                setValue("email", (parsedAccount?.email || ""))
            }
        }
    }, [credentialSchema, setValue, setRememberAccount])

    const handleSignIn = handleSubmit(async (data) => {
        try {
            console.log("SignIn data:", data)

            const timestamp = new Date().getTime()
            const mockToken = `mock-jwt-token-${timestamp}`

            localStorage.setItem("rememberAccount", JSON.stringify({
                email: data.email,
                createdAt: new Date().toISOString()
            }))

            localStorage.setItem("sessionToken", mockToken)

            alert("Sign in successful! (Mock)")
            window.location.replace("/")

        } catch (error) {
            console.log(error)
        }
    })

    const handleAnotherAccount = () => {
        localStorage.removeItem("rememberAccount")
        setValue("email", "")
        setRememberAccount(undefined)
    }

    useLayoutEffect(() => {
        if (hasRememberAccount.current === false) {
            reviewRememberedAccount()
        }
        hasRememberAccount.current = true
    }, [reviewRememberedAccount])

    return {
        control,
        errors,
        handleSignIn,
        waitAuthUser: false,
        rememberAccount,
        handleAnotherAccount,
    };
}
