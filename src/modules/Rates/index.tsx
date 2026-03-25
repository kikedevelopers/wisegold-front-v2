import { type FC, useState } from "react"
import {
    Box,
    Card,
    CardContent,
    Typography,
    Tabs,
    Tab,
    styled,
    Stack,
    Grid,
} from "@mui/material"

// Mock data structure matching the API response
interface RateCategory {
    id: string
    name: string
    value: number
}

interface RatesData {
    accountCollateralParameters: RateCategory[]
    interestRates: RateCategory[]
}

const MOCK_RATES: RatesData = {
    accountCollateralParameters: [
        { id: "1", name: "Minimum Required Collateral", value: 20.0 },
        { id: "2", name: "Minimum Required Collateral", value: 20.0 },
    ],
    interestRates: [
        { id: "3", name: "Minimum Required Collateral", value: 20.0 },
        { id: "4", name: "Minimum Required Collateral", value: 20.0 },
        { id: "5", name: "Minimum Required Collateral", value: 20.0 },
        { id: "6", name: "Minimum Required Collateral", value: 20.0 },
        { id: "7", name: "Minimum Required Collateral", value: 20.0 },
        { id: "8", name: "Minimum Required Collateral", value: 20.0 },
        { id: "9", name: "Minimum Required Collateral", value: 20.0 },
        { id: "10", name: "Minimum Required Collateral", value: 20.0 },
        { id: "11", name: "Minimum Required Collateral", value: 20.0 },
    ],
}

const StyledTabs = styled(Tabs)(({ theme }) => ({
    borderBottom: `1px solid ${theme.palette.divider}`,
    "& .MuiTabs-flexContainer": {
        gap: theme.spacing(4),
    },
    "& .MuiTab-root": {
        textTransform: "none",
        fontSize: "0.875rem",
        fontWeight: 500,
        color: theme.palette.text.secondary,
        padding: theme.spacing(2, 0),
        minWidth: "auto",
        "&.Mui-selected": {
            color: theme.palette.text.primary,
            fontWeight: 600,
        },
    },
    "& .MuiTabs-indicator": {
        backgroundColor: theme.palette.primary.main,
        height: 2,
    },
}))

const RateCard: FC<{ rate: RateCategory }> = ({ rate }) => (
    <Card
        variant="outlined"
        sx={{
            borderRadius: 2,
            transition: "all 0.2s ease",
            cursor: "pointer",
            "&:hover": {
                borderColor: "primary.main",
                boxShadow: (theme) => theme.shadows[2],
            },
        }}
    >
        <CardContent
            sx={{
                padding: 2,
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                textAlign: "center",
                gap: 1,
            }}
        >
            <Typography
                variant="caption"
                color="text.secondary"
                fontSize="0.625rem"
                fontWeight={500}
                sx={{ textTransform: "uppercase", letterSpacing: "0.025em" }}
            >
                {rate.name}
            </Typography>
            <Typography variant="h5" fontWeight={700} fontSize="1.25rem">
                {rate.value.toFixed(2).replace(".", ",")}%
            </Typography>
        </CardContent>
    </Card>
)

const SectionTitle: FC<{ children: React.ReactNode }> = ({ children }) => (
    <Typography
        variant="subtitle2"
        fontWeight={600}
        fontSize="0.75rem"
        color="text.primary"
        sx={{ textTransform: "uppercase", letterSpacing: "0.025em" }}
    >
        {children}
    </Typography>
)

const Rates: FC = () => {
    const [activeTab, setActiveTab] = useState(0)

    const handleTabChange = (_event: React.SyntheticEvent, newValue: number) => {
        setActiveTab(newValue)
    }

    const renderRatesContent = () => (
        <Stack spacing={4}>
            {/* Account Collateral Parameters Section */}
            <Box>
                <SectionTitle>Account Collateral Parameters</SectionTitle>
                <Grid container spacing={2} sx={{ mt: 1.5 }}>
                    {MOCK_RATES.accountCollateralParameters.map((rate) => (
                        <Grid key={rate.id} size={{ xs: 6, sm: 4, md: 3, lg: 2 }}>
                            <RateCard rate={rate} />
                        </Grid>
                    ))}
                </Grid>
            </Box>

            {/* Interest Rates Section */}
            <Box>
                <SectionTitle>Interest Rates</SectionTitle>
                <Grid container spacing={2} sx={{ mt: 1.5 }}>
                    {MOCK_RATES.interestRates.map((rate) => (
                        <Grid key={rate.id} size={{ xs: 6, sm: 4, md: 3, lg: 1.5 }}>
                            <RateCard rate={rate} />
                        </Grid>
                    ))}
                </Grid>
            </Box>
        </Stack>
    )

    const renderClosingPricesContent = () => (
        <Box py={4}>
            <Typography variant="body1" color="text.secondary" textAlign="center">
                Closing Prices content will be implemented here
            </Typography>
        </Box>
    )

    return (
        <Box sx={{ width: "100%" }}>
            <Box sx={{ borderBottom: 1, borderColor: "divider" }}>
                <StyledTabs value={activeTab} onChange={handleTabChange}>
                    <Tab label="Interest Rates" />
                    <Tab label="Closing Prices" />
                </StyledTabs>
            </Box>

            <Box sx={{ py: 3 }}>
                {activeTab === 0 && renderRatesContent()}
                {activeTab === 1 && renderClosingPricesContent()}
            </Box>
        </Box>
    )
}

export default Rates
