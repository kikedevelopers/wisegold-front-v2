import { type FC, type ReactNode } from "react"
import {
    Card,
    CardContent,
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TableRow,
    Typography,
    Stack,
    Box,
    styled,
    alpha,
} from "@mui/material"
import type { HoldingsReportProps, UserType } from "./types"
import { useHoldingsData } from "./hooks/useHoldingsData"
import { formatCurrency, formatQuantity } from "@/utils/numbers"
import ProductIcon from "./components/ProductIcon"

const StyledTableCell = styled(TableCell)(({ theme }) => ({
    padding: theme.spacing(1.5),
    fontSize: "0.875rem",
    borderBottom: `1px solid ${theme.palette.divider}`,
}))

const StyledHeaderCell = styled(TableCell)(({ theme }) => ({
    padding: theme.spacing(1.5),
    fontWeight: 600,
    fontSize: "0.75rem",
    color: theme.palette.text.primary,
    borderBottom: `1px solid ${theme.palette.divider}`,
    backgroundColor: theme.palette.background.paper,
}))

const LiveQuoteCell = styled(StyledTableCell)(({ theme }) => ({
    backgroundColor: alpha(theme.palette.primary.main, 0.05),
}))

const LiveQuoteHeaderCell = styled(StyledHeaderCell)(({ theme }) => ({
    backgroundColor: alpha(theme.palette.primary.main, 0.05),
}))

interface HoldingsReportComponentProps extends HoldingsReportProps {
    title?: ReactNode
    description?: ReactNode
    userType?: UserType
}

const HoldingsReport: FC<HoldingsReportComponentProps> = ({
    holdings,
    prices,
    priceType = "closing",
    isLoading = false,
    adminData,
    title,
    description,
    userType = "admin",
}) => {
    const isAdmin = userType === "admin"
    const { rows } = useHoldingsData({ holdings, prices, priceType })

    // In admin mode, adminData.rows is the authoritative source (has closing price + live quotes)
    // For client/broker mode, fall back to useHoldingsData rows or mock data
    const mockRows = [
        { product: "Gold", productKey: "XAU", quantity: 100, price: 4125.00, marketValue: 5142.00 },
        { product: "Silver", productKey: "XAG", quantity: 100, price: 4125.00, marketValue: 5142.00 },
        { product: "Platinum", productKey: "XPT", quantity: 100, price: 4125.00, marketValue: 5142.00 },
        { product: "Palladium", productKey: "XPD", quantity: 100, price: 4125.00, marketValue: 5142.00 },
        { product: "Cash USD", productKey: "USD", quantity: 100, price: 4125.00, marketValue: 5142.00 },
    ]
    const displayRows = (isAdmin && adminData?.rows?.length)
        ? adminData.rows
        : (rows.length > 0 ? rows : mockRows)

    const liveQuotesData = adminData?.rows || displayRows.map(row => ({
        ...row,
        live: 20495.83,
        previous: 20495.83,
        change: 20495.83,
        changePercent: 20495.83,
    }))

    if (isLoading) {
        return (
            <Card variant="outlined">
                <CardContent>
                    <Box display="flex" justifyContent="center" alignItems="center" py={8}>
                        <Typography>Loading...</Typography>
                    </Box>
                </CardContent>
            </Card>
        )
    }

    return (
        <Card variant="outlined" sx={{ overflow: "hidden" }}>
            <CardContent sx={{ padding: "0 !important" }}>
                {/* Header Section */}
                <Stack direction="row">
                    {/* Left Header - Holdings Report */}
                    <Box flex={isAdmin ? 5.15 : 4} py={2} px={2}>
                        <Stack spacing={0.5}>
                            <Typography variant="h6" fontWeight={600} fontSize="1rem">
                                {title || "Holdings Report - Daily"}
                            </Typography>
                            <Typography variant="body2" color="text.secondary" fontSize="0.75rem">
                                {description || "Detailed report showing the composition of your metal and cash holdings, with updated valuation and balance sheet"}
                            </Typography>
                        </Stack>
                    </Box>

                    {/* Right Header - Live Quotes (Admin only) */}
                    {isAdmin && (
                        <Box flex={3.68} py={2} px={2} sx={{ backgroundColor: (theme) => alpha(theme.palette.primary.main, 0.05), borderLeft: "none" }}>
                            <Stack spacing={0.5}>
                                <Typography variant="h6" fontWeight={600} fontSize="1rem">
                                    Live Quotes
                                </Typography>
                                <Typography variant="body2" color="text.secondary" fontSize="0.75rem">
                                    Detailed report showing the composition of your metal
                                </Typography>
                            </Stack>
                        </Box>
                    )}
                </Stack>

                {/* Single Aligned Table */}
                <TableContainer>
                    <Table size="small" aria-label="holdings report table">
                        <TableHead>
                            <TableRow>
                                {/* Holdings Report Columns */}
                                <StyledHeaderCell>Product</StyledHeaderCell>
                                <StyledHeaderCell align="right">Quantity</StyledHeaderCell>
                                <StyledHeaderCell align="right">
                                    Price{priceType === "closing" ? "(Closing)" : ""}
                                </StyledHeaderCell>
                                <StyledHeaderCell align="right">Market Value</StyledHeaderCell>

                                {/* Live Quotes Columns (Admin only) */}
                                {isAdmin && (
                                    <>
                                        <LiveQuoteHeaderCell align="right">Live</LiveQuoteHeaderCell>
                                        <LiveQuoteHeaderCell align="right">Previous</LiveQuoteHeaderCell>
                                        <LiveQuoteHeaderCell align="right">Change Δ</LiveQuoteHeaderCell>
                                        <LiveQuoteHeaderCell align="right">Change Δ%</LiveQuoteHeaderCell>
                                    </>
                                )}
                            </TableRow>
                        </TableHead>
                        <TableBody>
                            {displayRows.map((row, index) => (
                                <TableRow key={`${row.productKey}-${index}`}>
                                    {/* Holdings Report Data */}
                                    <StyledTableCell>
                                        <Stack direction="row" spacing={1} alignItems="center">
                                            <ProductIcon productKey={row.productKey} />
                                            <Typography fontWeight={500} fontSize="0.875rem">
                                                {row.product}
                                            </Typography>
                                        </Stack>
                                    </StyledTableCell>
                                    <StyledTableCell align="right">
                                        {formatQuantity(row.quantity, row.productKey)}
                                    </StyledTableCell>
                                    <StyledTableCell align="right">
                                        {formatCurrency(row.price)}
                                    </StyledTableCell>
                                    <StyledTableCell align="right" sx={{ fontWeight: 500 }}>
                                        {formatCurrency(row.marketValue)}
                                    </StyledTableCell>

                                    {/* Live Quotes Data (Admin only) */}
                                    {isAdmin && liveQuotesData[index] && (
                                        <>
                                            <LiveQuoteCell align="right">
                                                {formatCurrency(liveQuotesData[index].live)}
                                            </LiveQuoteCell>
                                            <LiveQuoteCell align="right">
                                                {formatCurrency(liveQuotesData[index].previous)}
                                            </LiveQuoteCell>
                                            <LiveQuoteCell
                                                align="right"
                                                sx={{
                                                    color: liveQuotesData[index].change >= 0 ? "success.main" : "error.main",
                                                }}
                                            >
                                                {liveQuotesData[index].change >= 0 ? "+" : ""}
                                                {formatCurrency(liveQuotesData[index].change)}
                                            </LiveQuoteCell>
                                            <LiveQuoteCell
                                                align="right"
                                                sx={{
                                                    color: liveQuotesData[index].changePercent >= 0 ? "success.main" : "error.main",
                                                }}
                                            >
                                                {liveQuotesData[index].changePercent >= 0 ? "+" : ""}
                                                {liveQuotesData[index].changePercent.toFixed(2)}%
                                            </LiveQuoteCell>
                                        </>
                                    )}
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </TableContainer>
            </CardContent>
        </Card>
    )
}

export default HoldingsReport
