import { type FC } from "react"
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
import dayjs from "dayjs"
import { formatCurrency } from "@/utils/numbers"

const StyledTableCell = styled(TableCell)(({ theme }) => ({
    padding: theme.spacing(1.5),
    fontSize: "0.875rem",
    borderBottom: "none",
}))

const StyledHeaderCell = styled(TableCell)(({ theme }) => ({
    padding: theme.spacing(1.5),
    fontWeight: 600,
    fontSize: "0.75rem",
    color: theme.palette.text.secondary,
    borderBottom: `1px solid ${theme.palette.divider}`,
    backgroundColor: theme.palette.background.paper,
}))

const LabelCell = styled(StyledTableCell)({
    fontWeight: 500,
    color: "#6B7280",
})

const RedValueCell = styled(StyledTableCell)({
    color: "#EF4444",
    fontWeight: 500,
})

const ClosingRedValueCell = styled(StyledTableCell)(({ theme }) => ({
    color: "#EF4444",
    fontWeight: 500,
    borderRight: `1px solid ${theme.palette.divider}`,
}))

const ValueCell = styled(StyledTableCell)({
    fontWeight: 500,
})

const ClosingValueCell = styled(StyledTableCell)(({ theme }) => ({
    fontWeight: 500,
    borderRight: `1px solid ${theme.palette.divider}`,
}))

// Cell with bottom border for block separation
const BlockEndCell = styled(TableCell)(({ theme }) => ({
    padding: theme.spacing(1.5),
    fontSize: "0.875rem",
    fontWeight: 500,
    borderBottom: `1px solid ${theme.palette.divider}`,
}))

const ClosingBlockEndCell = styled(TableCell)(({ theme }) => ({
    padding: theme.spacing(1.5),
    fontSize: "0.875rem",
    fontWeight: 500,
    borderBottom: `1px solid ${theme.palette.divider}`,
    borderRight: `1px solid ${theme.palette.divider}`,
}))

const ClosingBlockEndLabelCell = styled(TableCell)(({ theme }) => ({
    padding: theme.spacing(1.5),
    fontSize: "0.875rem",
    fontWeight: 500,
    borderBottom: `1px solid ${theme.palette.divider}`,
    color: "#6B7280",
}))

const ClosingHeaderCell = styled(TableCell)(({ theme }) => ({
    padding: theme.spacing(1.5),
    fontWeight: 600,
    fontSize: "0.75rem",
    color: theme.palette.text.secondary,
    borderBottom: `1px solid ${theme.palette.divider}`,
    backgroundColor: theme.palette.background.paper,
}))

interface SummaryAccountProps {
    metrics: {
        marketValueAccount: number
        outstandingFinancingBalance: number
        netEquityAtMarket: number
        grossMTDStorageRevenue: number
        intermediariesStorageRebates: number
        netMTDStorageRevenue: number
        grossMTDInterestRevenue: number
        intermediariesInterestRebates: number
        netMTDInterestRevenue: number
        totalMTDRevenue: number
    }
    timestamps?: {
        closingTimestamp: string
        liveTimestamp: string
        previousTimestamp: string
    }
}

const SummaryAccount: FC<SummaryAccountProps> = ({ metrics, timestamps }) => {
    const closingValues = {
        marketValue: metrics.marketValueAccount,
        outstandingFinancing: metrics.outstandingFinancingBalance,
        netEquity: metrics.netEquityAtMarket,
        grossStorageRevenue: metrics.grossMTDStorageRevenue,
        storageRebates: metrics.intermediariesStorageRebates,
        netStorageRevenue: metrics.netMTDStorageRevenue,
        grossInterestRevenue: metrics.grossMTDInterestRevenue,
        interestRebates: metrics.intermediariesInterestRebates,
        netInterestRevenue: metrics.netMTDInterestRevenue,
        totalRevenue: metrics.totalMTDRevenue,
    }

    const formatTimestamp = (timestamp: string) => {
        if (!timestamp) return "N/A"
        return dayjs(timestamp).format("dddd, MMMM Do, YYYY h:mm A z")
    }

    const liveValues = {
        marketValue: metrics.marketValueAccount,
        outstandingFinancing: metrics.outstandingFinancingBalance,
        netEquity: metrics.netEquityAtMarket,
        grossStorageRevenue: metrics.grossMTDStorageRevenue,
        storageRebates: metrics.intermediariesStorageRebates,
        netStorageRevenue: metrics.netMTDStorageRevenue,
        grossInterestRevenue: metrics.grossMTDInterestRevenue,
        interestRebates: metrics.intermediariesInterestRebates,
        netInterestRevenue: metrics.netMTDInterestRevenue,
        totalRevenue: metrics.totalMTDRevenue,
    }

    return (
        <Card variant="outlined" sx={{ overflow: "hidden", borderRadius: 2 }}>
            <CardContent sx={{ padding: "0 !important" }}>
                {/* Header */}
                <Box py={2} px={2} borderColor="divider">
                    <Stack spacing={0.5}>
                        <Typography variant="h6" fontWeight={600} fontSize="1rem">
                            Summary Account
                        </Typography>
                        <Typography variant="body2" color="text.secondary" fontSize="0.875rem">
                            Summary of account holdings
                        </Typography>
                    </Stack>
                </Box>

                {/* Table */}
                <TableContainer>
                    <Table size="small" aria-label="summary account table">
                        <TableHead>
                            <TableRow>
                                <StyledHeaderCell sx={{ width: "50%" }}></StyledHeaderCell>
                                <ClosingHeaderCell align="right">Closing</ClosingHeaderCell>
                                <StyledHeaderCell align="right">Live</StyledHeaderCell>
                            </TableRow>
                        </TableHead>
                        <TableBody>
                            {/* BLOCK 1: Market Value Section */}
                            <TableRow>
                                <LabelCell>Market Value of Account</LabelCell>
                                <ClosingValueCell align="right">{formatCurrency(closingValues.marketValue)}</ClosingValueCell>
                                <ValueCell align="right">{formatCurrency(liveValues.marketValue)}</ValueCell>
                            </TableRow>
                            <TableRow>
                                <LabelCell sx={{ color: "#EF4444" }}>Outstanding Financing Balance</LabelCell>
                                <ClosingRedValueCell align="right">{formatCurrency(closingValues.outstandingFinancing)}</ClosingRedValueCell>
                                <RedValueCell align="right">{formatCurrency(liveValues.outstandingFinancing)}</RedValueCell>
                            </TableRow>
                            <TableRow>
                                <ClosingBlockEndLabelCell>Net Equity at Market</ClosingBlockEndLabelCell>
                                <ClosingBlockEndCell align="right">{formatCurrency(closingValues.netEquity)}</ClosingBlockEndCell>
                                <BlockEndCell align="right">{formatCurrency(liveValues.netEquity)}</BlockEndCell>
                            </TableRow>

                            {/* BLOCK 2: Storage Revenue Section */}
                            <TableRow>
                                <LabelCell>Gross Month to Date Storage Revenue</LabelCell>
                                <ClosingValueCell align="right">{formatCurrency(closingValues.grossStorageRevenue)}</ClosingValueCell>
                                <ValueCell align="right">{formatCurrency(liveValues.grossStorageRevenue)}</ValueCell>
                            </TableRow>
                            <TableRow>
                                <LabelCell>Intermediaries Storage Rebates</LabelCell>
                                <ClosingValueCell align="right">{formatCurrency(closingValues.storageRebates)}</ClosingValueCell>
                                <ValueCell align="right">{formatCurrency(liveValues.storageRebates)}</ValueCell>
                            </TableRow>
                            <TableRow>
                                <ClosingBlockEndLabelCell>Net Month to Date Storage Revenue:</ClosingBlockEndLabelCell>
                                <ClosingBlockEndCell align="right">{formatCurrency(closingValues.netStorageRevenue)}</ClosingBlockEndCell>
                                <BlockEndCell align="right">{formatCurrency(liveValues.netStorageRevenue)}</BlockEndCell>
                            </TableRow>

                            {/* BLOCK 3: Interest Revenue Section */}
                            <TableRow>
                                <LabelCell>Gross Month to Date Interest Revenue</LabelCell>
                                <ClosingValueCell align="right">{formatCurrency(closingValues.grossInterestRevenue)}</ClosingValueCell>
                                <ValueCell align="right">{formatCurrency(liveValues.grossInterestRevenue)}</ValueCell>
                            </TableRow>
                            <TableRow>
                                <LabelCell>Intermediaries Interest Rebates</LabelCell>
                                <ClosingValueCell align="right">{formatCurrency(closingValues.interestRebates)}</ClosingValueCell>
                                <ValueCell align="right">{formatCurrency(liveValues.interestRebates)}</ValueCell>
                            </TableRow>
                            <TableRow>
                                <LabelCell>Net Month to Date Interest Revenue</LabelCell>
                                <ClosingValueCell align="right">{formatCurrency(closingValues.netInterestRevenue)}</ClosingValueCell>
                                <ValueCell align="right">{formatCurrency(liveValues.netInterestRevenue)}</ValueCell>
                            </TableRow>
                            <TableRow>
                                <LabelCell>Total MTD (Net Storage + Net Interest) Revenue:</LabelCell>
                                <ClosingValueCell align="right" sx={{ fontWeight: 600 }}>{formatCurrency(closingValues.totalRevenue)}</ClosingValueCell>
                                <ValueCell align="right" sx={{ fontWeight: 600 }}>{formatCurrency(liveValues.totalRevenue)}</ValueCell>
                            </TableRow>
                        </TableBody>
                    </Table>
                </TableContainer>

                {/* Footer */}
                <Box py={1.5} px={2} borderTop={1} borderColor="divider" bgcolor={alpha("#000", 0.02)}>
                    <Stack spacing={0.5} alignItems="flex-end">
                        <Typography variant="caption" color="text.secondary" fontSize="0.75rem">
                            Live Prices: {timestamps ? formatTimestamp(timestamps.liveTimestamp) : "N/A"}
                        </Typography>
                        <Typography variant="caption" color="text.secondary" fontSize="0.75rem">
                            Previous Prices: {timestamps ? formatTimestamp(timestamps.previousTimestamp) : "N/A"}
                        </Typography>
                        <Typography variant="caption" color="text.secondary" fontSize="0.75rem">
                            Closing Prices: {timestamps ? formatTimestamp(timestamps.closingTimestamp) : "N/A"}
                        </Typography>
                    </Stack>
                </Box>
            </CardContent>
        </Card>
    )
}

export default SummaryAccount
