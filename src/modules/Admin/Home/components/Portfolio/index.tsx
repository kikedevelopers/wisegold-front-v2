import HoldingsReport from "@component/HoldingsReport"
import { useHoldingsReport } from "@component/HoldingsReport/hooks/useHoldingsReport"
import CapitalRatioChart from "@component/CapitalRatioChart"
import HoldingsComposition from "@component/HoldingsComposition"
import { Box, Grid, Stack, CircularProgress, Alert } from "@mui/material"
import SummaryAccount from "./components/SummaryAccount"

const Portfolio = () => {
    const { data: holdingsData, isLoading, error } = useHoldingsReport()

    if (isLoading) {
        return (
            <Box display="flex" justifyContent="center" alignItems="center" minHeight="400px">
                <CircularProgress />
            </Box>
        )
    }

    if (error) {
        return (
            <Box>
                <Alert severity="error">
                    Error loading holdings data: {error instanceof Error ? error.message : "Unknown error"}
                </Alert>
            </Box>
        )
    }

    if (!holdingsData) {
        return (
            <Box>
                <Alert severity="warning">No holdings data available</Alert>
            </Box>
        )
    }

    const { rows, metrics, balance, timestamps } = holdingsData

    // Transform balance to simple prices object for HoldingsComposition
    const prices = {
        AU: rows.find(r => r.productKey === "AU")?.price || 0,
        AG: rows.find(r => r.productKey === "AG")?.price || 0,
        PT: rows.find(r => r.productKey === "PT")?.price || 0,
        PD: rows.find(r => r.productKey === "PD")?.price || 0,
    }

    const adminData = {
        rows,
        metrics,
    }

    const holdings = {
        balance,
        metrics: {
            marketValueAccount: metrics.marketValueAccount,
            outstandingFinancingBalance: metrics.outstandingFinancingBalance,
            netEquityAtMarket: metrics.netEquityAtMarket,
            excessEquityValue: metrics.excessEquityValue,
        },
    }

    return (
        <Box>
            <HoldingsReport
                userType="admin"
                holdings={holdings}
                prices={prices}
                adminData={adminData}
                title="Holdings Report - Daily"
                description="Detailed report showing the composition of your metal and cash holdings, with updated valuation and balance sheet"
            />
            <Grid container spacing={2} mt={2}>
                <Grid size={{ xs: 12, md: 7 }}>
                    <SummaryAccount metrics={metrics} timestamps={timestamps} />
                </Grid>
                <Grid size={{ xs: 12, md: 5 }}>
                    <Stack spacing={2}>
                        <CapitalRatioChart
                            outstandingFinancingBalance={metrics.outstandingFinancingBalance}
                            netEquityAtMarket={metrics.netEquityAtMarket}
                        />
                        <HoldingsComposition
                            holdings={balance}
                            prices={prices}
                        />
                    </Stack>
                </Grid>
            </Grid>
        </Box>
    )
}

export default Portfolio
