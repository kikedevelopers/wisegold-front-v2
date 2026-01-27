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
    CircularProgress,
    Box,
    styled,
} from "@mui/material"
import type { HoldingsReportProps } from "./types"
import { useHoldingsData } from "./hooks/useHoldingsData"
import { formatCurrency, formatQuantity } from "@/utils/numbers"

const TableWrapper = styled(TableContainer)(({ theme }) => ({
    "& .MuiTableRow-root": {
        "& td": {
            padding: theme.spacing(1.5),
        },
    },
    "& .row-item": {
        "& .product-name": {
            height: "30px",
            fontWeight: 600,
        },
    },
    "& .row-totalizer:nth-child(2n + 1)": {
        "& td": {
            border: "none",
        },
    },
    "& .row-totalizer": {
        "& td": {
            padding: theme.spacing(1),
        },
    },
}))

interface HoldingsReportComponentProps extends HoldingsReportProps {
    title?: ReactNode
    description?: ReactNode
}

const HoldingsReport: FC<HoldingsReportComponentProps> = ({
    holdings,
    prices,
    priceType = "closing",
    isLoading = false,
    title,
    description,
}) => {
    const { rows, metrics } = useHoldingsData({ holdings, prices, priceType })

    if (isLoading) {
        return (
            <Card variant="outlined" >
                <CardContent>
                    <Box display="flex" justifyContent="center" alignItems="center" py={8}>
                        <CircularProgress />
                    </Box>
                </CardContent>
            </Card>
        )
    }

    return (
        <Card variant="outlined">
            <CardContent>
                {(title || description) && (
                    <Stack spacing={1} mb={3}>
                        {title && (
                            <Typography variant="h6" fontWeight={600}>
                                {title}
                            </Typography>
                        )}
                        {description && (
                            <Typography variant="body2" color="text.secondary">
                                {description}
                            </Typography>
                        )}
                    </Stack>
                )}

                <TableWrapper>
                    <Table sx={{ minWidth: 700 }} aria-label="holdings report table">
                        <TableHead>
                            <TableRow>
                                <TableCell>Product</TableCell>
                                <TableCell align="right">Quantity</TableCell>
                                <TableCell align="right">Price {priceType === "closing" ? "(Closing)" : "(Market)"} </TableCell>
                                <TableCell align="right">Market Value</TableCell>
                            </TableRow>
                        </TableHead>
                        <TableBody>
                            {rows.map((row, index) => (
                                <TableRow key={`${row.productKey}-${index}`} className="row-item" >
                                    <TableCell className="product-name" >{row.product}</TableCell>
                                    <TableCell align="right">
                                        {formatQuantity(row.quantity, row.productKey)}
                                    </TableCell>
                                    <TableCell align="right">{formatCurrency(row.price)}</TableCell>
                                    <TableCell align="right">{formatCurrency(row.marketValue)}</TableCell>
                                </TableRow>
                            ))}

                            <TableRow className="row-totalizer" >
                                <TableCell colSpan={4} sx={{ pt: ({ spacing }) => `${spacing(2)} !important`, pb: ({ spacing }) => `${spacing(2)} !important`, border: "none" }}>
                                    <Stack spacing={0.5}>
                                        <Typography variant="subtitle1" fontWeight={600}>
                                            Summary Account
                                        </Typography>
                                        <Typography variant="body2" color="text.secondary">
                                            Summary of account holdings
                                        </Typography>
                                    </Stack>
                                </TableCell>
                            </TableRow>

                            <TableRow className="row-totalizer" >
                                <TableCell colSpan={3}>Market Value of Account</TableCell>
                                <TableCell align="right">
                                    {formatCurrency(metrics.marketValueAccount)}
                                </TableCell>
                            </TableRow>

                            <TableRow className="row-totalizer" >
                                <TableCell colSpan={3} sx={{ color: "error.main" }}>
                                    Outstanding Financing Balance
                                </TableCell>
                                <TableCell align="right" sx={{ color: "error.main" }}>
                                    {formatCurrency(metrics.outstandingFinancingBalance)}
                                </TableCell>
                            </TableRow>

                            <TableRow className="row-totalizer" >
                                <TableCell colSpan={3}>Net Equity at Market</TableCell>
                                <TableCell align="right">
                                    {formatCurrency(metrics.netEquityAtMarket)}
                                </TableCell>
                            </TableRow>

                            <TableRow className="row-totalizer" >
                                <TableCell colSpan={3}>Excess Equity Value</TableCell>
                                <TableCell align="right">
                                    {formatCurrency(metrics.excessEquityValue)}
                                </TableCell>
                            </TableRow>
                        </TableBody>
                    </Table>
                </TableWrapper>
            </CardContent>
        </Card>
    )
}

export default HoldingsReport
