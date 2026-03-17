import { Box, Button, Stack, Typography } from "@mui/material"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { z } from "zod"
import SignatureInput from "@component/SignatureInput"
import { ArrowRightIcon } from "lucide-react"

const signatureSchema = z.object({
    signature: z.string().min(1, "Signature is required"),
    ip_address: z.string(),
})

type SignatureSchemaType = z.infer<typeof signatureSchema>

interface SignatureSectionProps {
    onSubmit: (data: { signature: string; ip_address: string }) => void
    isSubmitting?: boolean
}

const SignatureSection = ({ onSubmit, isSubmitting = false }: SignatureSectionProps) => {
    const form = useForm<SignatureSchemaType>({
        resolver: zodResolver(signatureSchema),
        defaultValues: {
            signature: "",
            ip_address: "",
        },
        mode: "onSubmit",
    })

    const {
        control,
        handleSubmit,
        formState: { errors },
    } = form

    const handleFormSubmit = handleSubmit((data) => {
        onSubmit(data)
    })

    return (
        <Box component="form" onSubmit={handleFormSubmit}>
            <Stack alignItems="center" spacing={3}>
                <Typography variant="body2" textAlign="center">
                    In order to complete and submit this document, you must acknowledge your agreement to the terms above:
                </Typography>

                <Stack spacing={3} alignItems="center" mt={6}>
                    <SignatureInput
                        control={control}
                        signatureFieldName="signature"
                        ipFieldName="ip_address"
                        signatureError={errors.signature?.message}
                        ipError={errors.ip_address?.message}
                    />

                    <Button
                        type="submit"
                        variant="contained"
                        endIcon={<ArrowRightIcon />}
                        disabled={isSubmitting}
                    >
                        {isSubmitting ? "Submitting..." : "Sign Document"}
                    </Button>
                </Stack>
            </Stack>
        </Box>
    )
}

export default SignatureSection
