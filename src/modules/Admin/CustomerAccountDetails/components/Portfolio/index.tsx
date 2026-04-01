import HoldingsReport from "@component/HoldingsReport"
import CapitalRatioChart from "@component/CapitalRatioChart"
import HoldingsComposition from "@component/HoldingsComposition"
import { Box, Grid, Stack, CircularProgress, Alert } from "@mui/material"
import SummaryAccount from "./components/SummaryAccount"
import { useSimpleBalance } from "../../hooks/useSimpleBalance"
import { useLivePrices } from "../../hooks/useLivePrices"
import { useMemo } from "react"
import type { TransactionDetailsTransformed } from "@/api/services/account/schemas/transactionDetailsByIdSchema"

interface PortfolioTabProps {
    accountId: string
    transactionDetails: TransactionDetailsTransformed
}

const PortfolioTab = ({ accountId, transactionDetails }: PortfolioTabProps) => {
    const { data: simpleBalance, isLoading, error } = useSimpleBalance(accountId)
    const { data: livePricesData } = useLivePrices()

    const timestamps = useMemo(() => {
        const firstMetal = livePricesData?.data.prices.AU ?? livePricesData?.data.prices.AG
        if (!firstMetal) return undefined
        return {
            closingTimestamp: firstMetal.ClosingTimestamp,
            liveTimestamp: firstMetal.LiveTimestamp,
            previousTimestamp: firstMetal.PreviousTimestamp,
        }
    }, [livePricesData])

    const portfolioData = useMemo(() => {
        if (!simpleBalance || !transactionDetails) return null

        type MetalSymbol = "AU" | "AG" | "PT" | "PD"
        const metalSymbols: MetalSymbol[] = ["AU", "AG", "PT", "PD"]

        const closingPrices: Record<MetalSymbol, number> = {
            AU: livePricesData?.data.prices.AU?.ClosingValue ?? 0,
            AG: livePricesData?.data.prices.AG?.ClosingValue ?? 0,
            PT: livePricesData?.data.prices.PT?.ClosingValue ?? 0,
            PD: livePricesData?.data.prices.PD?.ClosingValue ?? 0,
        }

        // Prices object for HoldingsComposition (uses closing)
        const prices = closingPrices

        // Build rows for HoldingsReport from portfolio (exclude DEBT symbol)
        const rows = transactionDetails.portfolio
            .filter((item) => item.symbol !== "DEBT")
            .map((item) => {
                const isUSD = item.symbol === "USD"
                const closingPrice = isUSD ? 1 : (closingPrices[item.symbol as MetalSymbol] ?? 0)
                const quantity = item.total_ounces ?? item.total ?? 0
                const marketValue = quantity * closingPrice

                const liveDetail = !isUSD && metalSymbols.includes(item.symbol as MetalSymbol)
                    ? livePricesData?.data.prices[item.symbol as MetalSymbol]
                    : null

                return {
                    product: item.symbol,
                    productKey: item.symbol,
                    quantity,
                    price: closingPrice,
                    marketValue,
                    live: liveDetail?.LiveValue ?? closingPrice,
                    previous: liveDetail?.PreviousValue ?? closingPrice,
                    change: liveDetail?.Change ?? 0,
                    changePercent: parseFloat(liveDetail?.ChangePercent ?? "0"),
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
            balance,
        }
    }, [simpleBalance, transactionDetails, livePricesData])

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
                    <SummaryAccount metrics={portfolioData.metrics} timestamps={timestamps} />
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
