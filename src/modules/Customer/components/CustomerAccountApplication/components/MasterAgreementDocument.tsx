import { useRef } from "react"
import { Box, Paper, Typography } from "@mui/material"
import type { TransformedAccountStatusById } from "@/api/services/customer/schemas/accountStatusByIdSchema"
import AgreementCheckbox from "./AgreementCheckbox"
import ElectronicSignatureDisclaimer from "./ElectronicSignatureDisclaimer"
import { useDocumentAgreementsStore } from "../hooks/useDocumentAgreements.store"

interface MasterAgreementDocumentProps {
    clientData: TransformedAccountStatusById
    checkboxRef?: React.RefObject<HTMLDivElement | null>
}

const MasterAgreementDocument = ({ clientData, checkboxRef }: MasterAgreementDocumentProps) => {
    const document = clientData.master_agreement_document
    const { masterAgreement, setMasterAgreement, showErrors } = useDocumentAgreementsStore()
    const localRef = useRef<HTMLDivElement>(null)

    if (!document) {
        return null
    }

    return (
        <Box>
            <Typography variant="body1" fontWeight="bold" sx={{ mb: 1.5 }}>
                1. {document.name}
            </Typography>

            <Paper
                variant="outlined"
                sx={{
                    borderRadius: 2,
                    overflow: "hidden",
                    borderColor: "divider",
                }}
            >
                <Box
                    sx={{
                        maxHeight: 400,
                        overflowY: "auto",
                        p: 3,
                        typography: "body2",
                        lineHeight: 1.6,
                        color: "text.primary",
                        "& h2, & h3": {
                            fontWeight: "bold",
                            fontSize: "0.875rem",
                            mt: 2,
                            mb: 1,
                            textTransform: "uppercase",
                        },
                        "& h4, & h5": {
                            fontWeight: "bold",
                            fontSize: "0.875rem",
                            mt: 1.5,
                            mb: 0.5,
                        },
                        "& p": {
                            mb: 1,
                            textAlign: "justify",
                        },
                        "& ul, & ol": {
                            pl: 3,
                            mb: 1,
                        },
                        "& li": {
                            mb: 0.5,
                        },
                        "& a": {
                            color: "primary.main",
                            textDecoration: "underline",
                        },
                    }}
                    dangerouslySetInnerHTML={{ __html: document.template }}
                />
            </Paper>

            <AgreementCheckbox
                ref={checkboxRef || localRef}
                checked={masterAgreement}
                onChange={setMasterAgreement}
                error={showErrors && !masterAgreement}
            />

            <ElectronicSignatureDisclaimer />
        </Box>
    )
}

export default MasterAgreementDocument
