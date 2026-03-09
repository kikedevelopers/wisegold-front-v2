import { Stack } from "@mui/material"
import PatternFormat from "@/components/PatternFormat"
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
            <PatternFormat
                format="##.####"
                placeholder="Fee Purchase"
                value={feePurchase}
                onValueChange={(values) => onFeePurchaseChange(values.value)}
                size="small"
                sx={{
                    flex: 1,
                    "& .MuiOutlinedInput-root": { borderRadius: 1.5 },
                }}
            />
            <PatternFormat
                format="##.####"
                placeholder="Fee Sales"
                value={feeSales}
                onValueChange={(values) => onFeeSalesChange(values.value)}
                size="small"
                sx={{
                    flex: 1,
                    "& .MuiOutlinedInput-root": { borderRadius: 1.5 },
                }}
            />
        </Stack>
    </Stack>
)
