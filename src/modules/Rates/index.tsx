import { type FC, useState } from "react"
import { TabContext, TabPanel, TabList } from "@mui/lab"
import { Box, Container, Tab, CircularProgress, styled } from "@mui/material"
import { RateCard, SectionTitle } from "./components"
import { useGetRates } from "./hooks/useGetRates"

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
    const { data: rates, isLoading } = useGetRates()

    const handleTabChange = (_event: React.SyntheticEvent, newValue: string) => {
        setActiveTab(newValue)
    }

    if (isLoading) {
        return (
            <Container maxWidth="xl">
                <Box display="flex" justifyContent="center" alignItems="center" py={8}>
                    <CircularProgress />
                </Box>
            </Container>
        )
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
                    {rates?.accountCollateralParameters.map((rate, index) => (
                        <RateCard key={`collateral-${index}`} rate={rate} />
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
                    {rates?.interestRates.map((rate, index) => (
                        <RateCard key={`interest-${index}`} rate={rate} />
                    ))}
                </Box>
            </Box>

            {/* Premium Discount Rebates Section */}
            <Box>
                <SectionTitle>Premium Discount Rebates</SectionTitle>
                <Box
                    sx={{
                        display: "flex",
                        flexWrap: "wrap",
                        gap: 2,
                        mt: 1.5,
                        justifyContent: "flex-start",
                    }}
                >
                    {rates?.premiumDiscountRebates.map((rate, index) => (
                        <RateCard key={`rebate-${index}`} rate={rate} />
                    ))}
                </Box>
            </Box>
        </Box>
    )

    const renderClosingPricesContent = () => (
        <Box py={4} display="flex" justifyContent="center" alignItems="center">
            <CircularProgress />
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
