import { Typography } from "@mui/material"

const ElectronicSignatureDisclaimer = () => {
    return (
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
    )
}

export default ElectronicSignatureDisclaimer
