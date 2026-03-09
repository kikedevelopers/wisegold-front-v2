import { useForm } from "react-hook-form"
import { useState, useCallback } from "react"
import { zodResolver } from "@hookform/resolvers/zod"
import * as z from "zod"
import type { IpInfo } from "@/components/SignatureInput"

const signatureSchema = z.object({
    signature: z.string().min(1, "Signature is required"),
    ipAddress: z.string().min(1, "IP address is required"),
    verified: z.boolean().refine((val) => val === true, {
        message: "You must verify the information",
    }),
})

export type SignatureFormData = z.infer<typeof signatureSchema>

interface UseSignatureProps {
    onSubmit?: (data: SignatureFormData & { ipInfo: IpInfo | null }) => void
}

export const useSignature = ({ onSubmit }: UseSignatureProps = {}) => {
    const [ipInfo, setIpInfo] = useState<IpInfo | null>(null)
    const [isSubmitting, setIsSubmitting] = useState(false)

    const {
        control,
        handleSubmit,
        formState: { errors, isValid },
        setValue,
        watch,
    } = useForm<SignatureFormData>({
        resolver: zodResolver(signatureSchema),
        defaultValues: {
            signature: "",
            ipAddress: "",
            verified: false,
        },
        mode: "onChange",
    })

    const verified = watch("verified")

    const handleIpLoaded = useCallback((info: IpInfo) => {
        setIpInfo(info)
        if (info.ip) {
            setValue("ipAddress", info.ip, { shouldValidate: true })
        }
    }, [setValue])

    const handleVerifiedChange = useCallback((checked: boolean) => {
        setValue("verified", checked, { shouldValidate: true })
    }, [setValue])

    const handleFormSubmit = handleSubmit(async (data) => {
        setIsSubmitting(true)
        try {
            await onSubmit?.({ ...data, ipInfo })
        } finally {
            setIsSubmitting(false)
        }
    })

    return {
        control,
        errors,
        isValid,
        verified,
        ipInfo,
        isSubmitting,
        handleIpLoaded,
        handleVerifiedChange,
        handleFormSubmit,
    }
}
