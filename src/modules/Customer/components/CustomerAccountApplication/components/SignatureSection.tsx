import { useRef, useState } from "react"
import { Box, Button, Stack, Typography } from "@mui/material"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { z } from "zod"
import SignatureInput from "@component/SignatureInput"
import { ArrowRightIcon } from "lucide-react"
import { useDocumentAgreementsStore } from "../hooks/useDocumentAgreements.store"
import { useSearchParams } from "react-router"
import { useConfirmStageTwo } from "../hooks/useConfirmStageTwo"
import SuccessModal from "@module/Customer/components/SuccessModal"

const signatureSchema = z.object({
    signature: z.string().min(1, "Signature is required"),
    ip_address: z.string(),
})

type SignatureSchemaType = z.infer<typeof signatureSchema>

interface SignatureSectionProps {
    checkboxRefs: {
        masterAgreement: React.RefObject<HTMLDivElement | null>
        intermediaryAuthority: React.RefObject<HTMLDivElement | null>
        customerAccountSynopsis: React.RefObject<HTMLDivElement | null>
    }
}

const SignatureSection = ({ checkboxRefs }: SignatureSectionProps) => {
    const [searchParams] = useSearchParams()
    const accountId = searchParams.get("accountId")
    const { areAllChecked, getFirstUncheckedKey, setShowErrors } = useDocumentAgreementsStore()
    const { confirmStageTwoAsync, isLoading, confirmData } = useConfirmStageTwo()
    const [isModalOpen, setIsModalOpen] = useState(false)
    const submitButtonRef = useRef<HTMLButtonElement>(null)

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

    const scrollToUncheckedCheckbox = () => {
        const firstUncheckedKey = getFirstUncheckedKey()
        if (!firstUncheckedKey) return

        const refToScroll = checkboxRefs[firstUncheckedKey]
        if (refToScroll?.current) {
            refToScroll.current.scrollIntoView({
                behavior: "smooth",
                block: "center",
            })
        }
    }

    const handleFormSubmit = handleSubmit(async (data) => {
        if (!areAllChecked()) {
            setShowErrors(true)
            scrollToUncheckedCheckbox()
            return
        }

        const payload = {
            account_id: accountId || "",
            ip_address: data.ip_address,
            signature: data.signature,
            files: [],
        }

        try {
            const response = await confirmStageTwoAsync(payload)
            console.log("Document submission successful:", response)
            setIsModalOpen(true)
        } catch (error) {
            console.error("Document submission failed:", error)
        }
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
                        ref={submitButtonRef}
                        type="submit"
                        variant="contained"
                        endIcon={<ArrowRightIcon size={18} />}
                        disabled={isLoading}
                    >
                        {isLoading ? "Submitting..." : "Sign Document"}
                    </Button>
                </Stack>
            </Stack>

            <SuccessModal
                open={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                onContinue={() => setIsModalOpen(false)}
                message={confirmData?.message}
            />
        </Box>
    )
}

export default SignatureSection
