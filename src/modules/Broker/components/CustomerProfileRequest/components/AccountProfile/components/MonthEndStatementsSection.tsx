import { Stack, FormControlLabel, Checkbox, Typography } from "@mui/material"
import { SectionTitle } from "./InfoComponents"

interface MonthEndStatementsSectionProps {
    customerOnlineAccess: boolean
    retailDealerPrintout: boolean
    onCustomerOnlineAccessChange: (checked: boolean) => void
    onRetailDealerPrintoutChange: (checked: boolean) => void
}

export const MonthEndStatementsSection = ({
    customerOnlineAccess,
    retailDealerPrintout,
    onCustomerOnlineAccessChange,
    onRetailDealerPrintoutChange,
}: MonthEndStatementsSectionProps) => (
    <Stack spacing={1.5}>
        <SectionTitle>Month End Statements</SectionTitle>
        <FormControlLabel
            control={
                <Checkbox
                    checked={customerOnlineAccess}
                    onChange={(e) => onCustomerOnlineAccessChange(e.target.checked)}
                    size="small"
                />
            }
            label={
                <Typography variant="body2" sx={{ fontSize: "0.8125rem" }}>
                    Customer Online Access.
                </Typography>
            }
        />
        <FormControlLabel
            control={
                <Checkbox
                    checked={retailDealerPrintout}
                    onChange={(e) => onRetailDealerPrintoutChange(e.target.checked)}
                    size="small"
                />
            }
            label={
                <Typography variant="body2" sx={{ fontSize: "0.8125rem" }}>
                    Retail Dealer printout & Forwarding to Customer.
                </Typography>
            }
        />
    </Stack>
)
