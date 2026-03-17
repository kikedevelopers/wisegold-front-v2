import { useRef } from "react"
import { Box, Typography } from "@mui/material"
import type { TransformedAccountStatusById } from "@/api/services/customer/schemas/accountStatusByIdSchema"
import AgreementCheckbox from "./AgreementCheckbox"
import ElectronicSignatureDisclaimer from "./ElectronicSignatureDisclaimer"
import { useDocumentAgreementsStore } from "../hooks/useDocumentAgreements.store"

interface IntermediaryAuthorityDocumentProps {
    clientData: TransformedAccountStatusById
    checkboxRef?: React.RefObject<HTMLDivElement | null>
}

const IntermediaryAuthorityDocument = ({ clientData, checkboxRef }: IntermediaryAuthorityDocumentProps) => {
    const document = clientData.intermediary_authority_document
    const { intermediaryAuthority, setIntermediaryAuthority, showErrors } = useDocumentAgreementsStore()
    const localRef = useRef<HTMLDivElement>(null)

    if (!document) {
        return null
    }

    return (
        <Box>
            <Typography
                variant="body2"
                sx={{
                    textTransform: "uppercase",
                    fontWeight: 500,
                    letterSpacing: "0.025em",
                    mb: 2,
                    color: "text.primary",
                }}
            >
                {document.name}
            </Typography>

            <Box
                sx={{
                    typography: "body2",
                    lineHeight: 1.6,
                    color: "text.primary",
                    textAlign: "justify",
                    "& p": {
                        mb: 1.5,
                    },
                }}
                dangerouslySetInnerHTML={{ __html: document.template }}
            />

            <AgreementCheckbox
                ref={checkboxRef || localRef}
                checked={intermediaryAuthority}
                onChange={setIntermediaryAuthority}
                error={showErrors && !intermediaryAuthority}
            />

            <ElectronicSignatureDisclaimer />
        </Box>
    )
}

export default IntermediaryAuthorityDocument
