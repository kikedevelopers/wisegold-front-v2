import { useRef } from "react"
import { Box, Typography } from "@mui/material"
import type { TransformedAccountStatusById } from "@/api/services/customer/schemas/accountStatusByIdSchema"
import AgreementCheckbox from "./AgreementCheckbox"
import ElectronicSignatureDisclaimer from "./ElectronicSignatureDisclaimer"
import { useDocumentAgreementsStore } from "../hooks/useDocumentAgreements.store"

interface CustomerAccountSynopsisProps {
    clientData: TransformedAccountStatusById
    checkboxRef?: React.RefObject<HTMLDivElement | null>
}

const CustomerAccountSynopsis = ({ clientData, checkboxRef }: CustomerAccountSynopsisProps) => {
    const document = clientData.customer_account_synopsis
    const { customerAccountSynopsis, setCustomerAccountSynopsis, showErrors } = useDocumentAgreementsStore()
    const localRef = useRef<HTMLDivElement>(null)

    if (!document) {
        return null
    }

    return (
        <Box>
            <Typography variant="body1" fontWeight="bold" sx={{ mb: 2 }}>
                3. {document.name}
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
                    "& strong, & b": {
                        fontWeight: 600,
                    },
                }}
                dangerouslySetInnerHTML={{ __html: document.template }}
            />

            <AgreementCheckbox
                ref={checkboxRef || localRef}
                checked={customerAccountSynopsis}
                onChange={setCustomerAccountSynopsis}
                error={showErrors && !customerAccountSynopsis}
            />

            <ElectronicSignatureDisclaimer />
        </Box>
    )
}

export default CustomerAccountSynopsis
