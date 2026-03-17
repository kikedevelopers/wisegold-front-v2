import { Box, Checkbox, FormControlLabel, Typography } from "@mui/material"
import type { TransformedAccountStatusById } from "@/api/services/customer/schemas/accountStatusByIdSchema"

interface IntermediaryAuthorityDocumentProps {
    clientData: TransformedAccountStatusById
}

const IntermediaryAuthorityDocument = ({ clientData }: IntermediaryAuthorityDocumentProps) => {
    const document = clientData.intermediary_authority_document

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

            <FormControlLabel
                control={<Checkbox size="small" />}
                label={
                    <Typography variant="body2" color="text.secondary">
                        I have read and I DO agree to the terms above.
                    </Typography>
                }
                sx={{
                    mt: 4,
                    "& .MuiCheckbox-root": {
                        p: 0.5,
                        mr: 0.5,
                    },
                }}
            />

            <Typography
                variant="body2"
                sx={{
                    mt: 2,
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

export default IntermediaryAuthorityDocument
