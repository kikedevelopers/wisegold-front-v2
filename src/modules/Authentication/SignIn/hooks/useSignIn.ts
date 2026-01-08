import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { createSignInSchema, type SignInSchemaType, transformSignInData } from "../schemas/signIn.schema";
import { useLoginMutation } from "./useLoginMutation";
import { useAccountStore } from "../store/signIn.store";
import { saveToken } from "@util/token";
import localforage from "localforage";
import { useState } from "react";

export const useSignIn = () => {
    const rememberAccount = useAccountStore((state) => state.rememberAccount)
    const rememberedAccount = useAccountStore((state) => state.rememberedAccount)
    const [errorMessage, setErrorMessage] = useState<string>("")

    const loginMutation = useLoginMutation()
    const schema = createSignInSchema()

    const {
        control,
        handleSubmit,
        formState: { errors },
        setValue,
    } = useForm<SignInSchemaType>({
        resolver: zodResolver(schema),
        defaultValues: {
            email: (rememberedAccount?.email || ""),
            password: ""
        },
        mode: "onSubmit"
    })

    const handleSignIn = handleSubmit(async (data) => {
        try {
            setErrorMessage("")
            const payload = transformSignInData(data)
            loginMutation.mutate(payload, {
                onSuccess: async (resp) => {
                    const token = resp?.data
                    if (token) {
                        saveToken(token)
                        rememberAccount(payload.email)
                        await localforage.ready()
                        window.location.replace("/")
                    }
                },
                onError: (error) => {
                    const { message = "" } = (error || {})
                    setErrorMessage(message)
                }
            })
        } catch (error) {
            console.log(error)
        }
    })

    const handleUseAnotherAccount = () => {
        setValue("email", "")
        rememberAccount(null)
    }

    return {
        control,
        errors,
        handleSignIn,
        waitAuthUser: loginMutation.isPending,
        rememberedAccount,
        handleUseAnotherAccount,
        errorMessage,
    };
}
