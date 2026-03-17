import { Box, Checkbox, FormControlLabel, Paper, Typography } from "@mui/material"
import type { TransformedAccountStatusById } from "@/api/services/customer/schemas/accountStatusByIdSchema"

interface MasterAgreementDocumentProps {
    clientData: TransformedAccountStatusById
}

const MasterAgreementDocument = ({ clientData }: MasterAgreementDocumentProps) => {
    const document = clientData.master_agreement_document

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

            <FormControlLabel
                control={<Checkbox size="small" />}
                label={
                    <Typography variant="body2" color="text.secondary">
                        I have read and I DO agree to the terms above.
                    </Typography>
                }
                sx={{
                    mt: 2,
                    alignItems: "flex-start",
                    "& .MuiCheckbox-root": {
                        p: 0.5,
                        mr: 0.5,
                    },
                }}
            />

            <Typography
                variant="body2"
                sx={{
                    mt: 1,
                    fontStyle: "italic",
                    color: "text.secondary",
                    lineHeight: 1.5,
                }}
            >
                By submitting my signature and sending it via Internet, I acknowledge that I have read and
                understand all information provided during the application process; that I intend Wise Gold
                Advisory to rely upon it; that I intend to be bound thereby; and that I understand and agree
                that my electronic signature is the equivalent of a manual written signature.
            </Typography>
        </Box>
    )
}

export default MasterAgreementDocument
