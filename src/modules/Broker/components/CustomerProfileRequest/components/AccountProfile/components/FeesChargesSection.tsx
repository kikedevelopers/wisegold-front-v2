import { Stack, TextField } from "@mui/material"
import { SectionTitle } from "./InfoComponents"

interface FeesChargesSectionProps {
    feePurchase: string
    feeSales: string
    onFeePurchaseChange: (value: string) => void
    onFeeSalesChange: (value: string) => void
}

export const FeesChargesSection = ({
    feePurchase,
    feeSales,
    onFeePurchaseChange,
    onFeeSalesChange,
}: FeesChargesSectionProps) => (
    <Stack spacing={1.5}>
        <SectionTitle>Fees Charges</SectionTitle>
        <Stack direction="row" spacing={2} maxWidth={500}>
            <TextField
                placeholder="Fee Purchase"
                value={feePurchase}
                onChange={(e) => onFeePurchaseChange(e.target.value)}
                size="small"
                sx={{
                    flex: 1,
                    "& .MuiOutlinedInput-root": {
                        borderRadius: 1.5,
                    },
                }}
            />
            <TextField
                placeholder="Fee Sales"
                value={feeSales}
                onChange={(e) => onFeeSalesChange(e.target.value)}
                size="small"
                sx={{
                    flex: 1,
                    "& .MuiOutlinedInput-root": {
                        borderRadius: 1.5,
                    },
                }}
            />
        </Stack>
    </Stack>
)
