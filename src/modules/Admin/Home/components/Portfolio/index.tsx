import HoldingsReport from "@component/HoldingsReport"
import type { AdminHoldingsData } from "@component/HoldingsReport/types"
import { Box, Grid, Stack } from "@mui/material"
import SummaryAccount from "./components/SummaryAccount"
import CapitalRatioChart from "./components/CapitalRatioChart"
import HoldingsComposition from "./components/HoldingsComposition"

const MOCK_ADMIN_DATA: AdminHoldingsData = {
    rows: [
        {
            product: "Gold (AU)",
            productKey: "AU",
            quantity: 150,
            price: 2050,
            marketValue: 307500,
            live: 2055.50,
            previous: 2048.25,
            change: 7.25,
            changePercent: 0.35,
        },
        {
            product: "Silver (AG)",
            productKey: "AG",
            quantity: 5000,
            price: 24.50,
            marketValue: 122500,
            live: 24.75,
            previous: 24.30,
            change: 0.45,
            changePercent: 1.85,
        },
        {
            product: "Platinum (PT)",
            productKey: "PT",
            quantity: 25,
            price: 980,
            marketValue: 24500,
            live: 985.00,
            previous: 978.50,
            change: 6.50,
            changePercent: 0.66,
        },
        {
            product: "Palladium (PD)",
            productKey: "PD",
            quantity: 10,
            price: 1050,
            marketValue: 10500,
            live: 1048.00,
            previous: 1055.00,
            change: -7.00,
            changePercent: -0.66,
        },
        {
            product: "Cash (USD)",
            productKey: "USD",
            quantity: 75000,
            price: 1,
            marketValue: 75000,
            live: 1,
            previous: 1,
            change: 0,
            changePercent: 0,
        },
    ],
    metrics: {
        marketValueAccount: 540000,
        outstandingFinancingBalance: 125000,
        netEquityAtMarket: 415000,
        grossMTDStorageRevenue: 8500,
        intermediariesStorageRebates: 1275,
        netMTDStorageRevenue: 7225,
        grossMTDInterestRevenue: 12500,
        intermediariesInterestRebates: 1875,
        netMTDInterestRevenue: 10625,
        totalMTDRevenue: 17850,
    },
}

const MOCK_HOLDINGS = {
    balance: {
        AU: 150,
        AG: 5000,
        PT: 25,
        PD: 10,
        USD: 75000,
    },
    metrics: {
        marketValueAccount: 540000,
        outstandingFinancingBalance: 125000,
        netEquityAtMarket: 415000,
        excessEquityValue: 290000,
    },
}

const MOCK_PRICES = {
    AU: 2050,
    AG: 24.50,
    PT: 980,
    PD: 1050,
}

const Portfolio = () => {
    return (
        <Box>
            <HoldingsReport
                userType="admin"
                holdings={MOCK_HOLDINGS}
                prices={MOCK_PRICES}
                adminData={MOCK_ADMIN_DATA}
                title="Holdings Report - Daily"
                description="Detailed report showing the composition of your metal and cash holdings, with updated valuation and balance sheet"
            />
            <Grid container spacing={2} mt={2}>
                <Grid size={{ xs: 12, md: 7 }}>
                    <SummaryAccount metrics={MOCK_ADMIN_DATA.metrics} />
                </Grid>
                <Grid size={{ xs: 12, md: 5 }}>
                    <Stack spacing={2}>
                        <CapitalRatioChart
                            outstandingFinancingBalance={MOCK_ADMIN_DATA.metrics.outstandingFinancingBalance}
                            netEquityAtMarket={MOCK_ADMIN_DATA.metrics.netEquityAtMarket}
                        />
                        <HoldingsComposition
                            holdings={MOCK_HOLDINGS.balance}
                            prices={MOCK_PRICES}
                        />
                    </Stack>
                </Grid>
            </Grid>
        </Box>
    )
}

export default Portfolio
