import { type FC, useState } from "react"
import { TabContext, TabPanel, TabList } from "@mui/lab"
import { Box, Container, Tab, Typography, styled } from "@mui/material"
import { RateCard, SectionTitle, type RateCategory } from "./components"

// Mock data structure matching the API response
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

const StyledTabList = styled(TabList)(({ theme }) => ({
    minHeight: 48,
    "& .MuiTabs-flexContainer": {
        gap: theme.spacing(2),
    },
    "& .MuiTab-root": {
        minWidth: 120,
        padding: "12px 24px",
        textTransform: "none",
        fontSize: "0.875rem",
        fontWeight: 500,
        color: theme.palette.text.secondary,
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

const Rates: FC = () => {
    const [activeTab, setActiveTab] = useState("interest-rates")

    const handleTabChange = (_event: React.SyntheticEvent, newValue: string) => {
        setActiveTab(newValue)
    }

    const renderRatesContent = () => (
        <Box sx={{ display: "flex", flexDirection: "column", gap: 4, py: 3 }}>
            {/* Account Collateral Parameters Section */}
            <Box>
                <SectionTitle>Account Collateral Parameters</SectionTitle>
                <Box
                    sx={{
                        display: "flex",
                        flexWrap: "wrap",
                        gap: 2,
                        mt: 1.5,
                        justifyContent: "flex-start",
                    }}
                >
                    {MOCK_RATES.accountCollateralParameters.map((rate) => (
                        <RateCard key={rate.id} rate={rate} />
                    ))}
                </Box>
            </Box>

            {/* Interest Rates Section */}
            <Box>
                <SectionTitle>Interest Rates</SectionTitle>
                <Box
                    sx={{
                        display: "flex",
                        flexWrap: "wrap",
                        gap: 2,
                        mt: 1.5,
                        justifyContent: "flex-start",
                    }}
                >
                    {MOCK_RATES.interestRates.map((rate) => (
                        <RateCard key={rate.id} rate={rate} />
                    ))}
                </Box>
            </Box>
        </Box>
    )

    const renderClosingPricesContent = () => (
        <Box py={4}>
            <Typography variant="body1" color="text.secondary" textAlign="center">
                Closing Prices content will be implemented here
            </Typography>
        </Box>
    )

    return (
        <Container maxWidth="xl">
            <TabContext value={activeTab}>
                <Box
                    sx={{
                        width: "100%",
                        position: "relative",
                        overflowX: "unset",
                    }}
                >
                    <StyledTabList onChange={handleTabChange}>
                        <Tab label="Interest Rates" value="interest-rates" />
                        <Tab label="Closing Prices" value="closing-prices" />
                    </StyledTabList>
                    <Box sx={{
                        borderBottom: (theme) => `1px solid ${theme.palette.grey[300]}`,
                        position: "absolute",
                        bottom: 3,
                        right: "-9vw",
                        width: "100vw",
                    }} />
                </Box>
                <TabPanel value="interest-rates" sx={{ px: 0 }}>
                    {renderRatesContent()}
                </TabPanel>
                <TabPanel value="closing-prices" sx={{ px: 0 }}>
                    {renderClosingPricesContent()}
                </TabPanel>
            </TabContext>
        </Container>
    )
}

export default Rates
