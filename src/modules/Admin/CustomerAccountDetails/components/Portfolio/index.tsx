import HoldingsReport from "@component/HoldingsReport"
import CapitalRatioChart from "@component/CapitalRatioChart"
import HoldingsComposition from "@component/HoldingsComposition"
import { Box, Grid, Stack, CircularProgress, Alert } from "@mui/material"
import SummaryAccount from "./components/SummaryAccount"
import { useSimpleBalance } from "../../hooks/useSimpleBalance"
import { useMemo } from "react"
import type { TransactionDetailsTransformed } from "@/api/services/account/schemas/transactionDetailsByIdSchema"

interface PortfolioTabProps {
    accountId: string
    transactionDetails: TransactionDetailsTransformed
}

const PortfolioTab = ({ accountId, transactionDetails }: PortfolioTabProps) => {
    const { data: simpleBalance, isLoading, error } = useSimpleBalance(accountId)

    const portfolioData = useMemo(() => {
        if (!simpleBalance || !transactionDetails) return null

        // Extract prices from metals_transactions
        const prices = {
            AU: transactionDetails.metals_transactions.find((t) => t.pricing_snapshot?.asset === "AU")?.pricing_snapshot?.total || 0,
            AG: transactionDetails.metals_transactions.find((t) => t.pricing_snapshot?.asset === "AG")?.pricing_snapshot?.total || 0,
            PT: transactionDetails.metals_transactions.find((t) => t.pricing_snapshot?.asset === "PT")?.pricing_snapshot?.total || 0,
            PD: transactionDetails.metals_transactions.find((t) => t.pricing_snapshot?.asset === "PD")?.pricing_snapshot?.total || 0,
        }

        // Build rows for HoldingsReport from portfolio
        const rows = transactionDetails.portfolio.map((item) => {
            const price = item.symbol === "USD" ? 1 : prices[item.symbol as keyof typeof prices] || 0
            const quantity = item.total_ounces || item.total || 0
            const marketValue = quantity * price

            return {
                product: item.symbol,
                productKey: item.symbol,
                quantity,
                price,
                marketValue,
                live: price,
                previous: price,
                change: 0,
                changePercent: 0,
            }
        })

        // Build balance object for HoldingsComposition
        const balance = {
            AU: simpleBalance.lastTransactionBalance.AU,
            AG: simpleBalance.lastTransactionBalance.AG,
            PT: simpleBalance.lastTransactionBalance.PT,
            PD: simpleBalance.lastTransactionBalance.PD,
            USD: simpleBalance.lastTransactionBalance.USD,
        }

        // Metrics from simpleBalance
        const metrics = {
            marketValueAccount: simpleBalance.accountMetrics.marketValueAccount,
            outstandingFinancingBalance: simpleBalance.accountMetrics.outstandingFinancingBalance,
            netEquityAtMarket: simpleBalance.accountMetrics.netEquityAtMarket,
            excessEquityValue: simpleBalance.accountMetrics.excessEquityValue,
            minimumRequiredCollateral: simpleBalance.accountMetrics.minimumRequiredCollateral,
            distanceToMarginCall: simpleBalance.accountMetrics.distanceToMarginCall,
            collateralCallLevel: simpleBalance.accountMetrics.collateralCallLevel,
            equityRatio: simpleBalance.accountMetrics.equityRatio,
            leverage: simpleBalance.accountMetrics.leverage,
            grossMTDStorageRevenue: 0,
            intermediariesStorageRebates: 0,
            netMTDStorageRevenue: 0,
            grossMTDInterestRevenue: 0,
            intermediariesInterestRebates: 0,
            netMTDInterestRevenue: 0,
            totalMTDRevenue: 0,
        }

        // Get timestamps from metals_transactions
        const timestamps = transactionDetails.metals_transactions
            .filter((t) => t.created_at)
            .map((t) => t.created_at)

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

        return {
            holdings,
            prices,
            adminData,
            metrics,
            timestamps,
            balance,
        }
    }, [simpleBalance, transactionDetails])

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
                    Error loading balance data: {error instanceof Error ? error.message : "Unknown error"}
                </Alert>
            </Box>
        )
    }

    if (!portfolioData) {
        return (
            <Box>
                <Alert severity="warning">No portfolio data available</Alert>
            </Box>
        )
    }

    return (
        <Box>
            <HoldingsReport
                userType="admin"
                holdings={portfolioData.holdings}
                prices={portfolioData.prices}
                adminData={portfolioData.adminData}
                title="Holdings Report - Daily"
                description="Detailed report showing the composition of your metal and cash holdings, with updated valuation and balance sheet"
            />
            <Grid container spacing={2} mt={2}>
                <Grid size={{ xs: 12, md: 7 }}>
                    <SummaryAccount metrics={portfolioData.metrics} timestamps={portfolioData.timestamps} />
                </Grid>
                <Grid size={{ xs: 12, md: 5 }}>
                    <Stack spacing={2}>
                        <CapitalRatioChart
                            outstandingFinancingBalance={portfolioData.metrics.outstandingFinancingBalance}
                            netEquityAtMarket={portfolioData.metrics.netEquityAtMarket}
                        />
                        <HoldingsComposition
                            holdings={portfolioData.balance}
                            prices={portfolioData.prices}
                        />
                    </Stack>
                </Grid>
            </Grid>
        </Box>
    )
}

export default PortfolioTab
