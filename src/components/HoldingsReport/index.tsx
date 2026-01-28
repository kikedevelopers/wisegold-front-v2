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
import AdminExtension from "./components/AdminExtension"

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
    "& .row-totalizer:nth-of-type(2n + 1)": {
        "& td": {
            border: "none",
        },
    },
    "& .row-totalizer": {
        "& td": {
            padding: theme.spacing(1),
            border: "none",
        },
    },
    "& .block-divider": {
        "& td": {
            borderBottom: `1px solid ${theme.palette.divider}`,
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
    variant = "default",
    adminData,
    title,
    description,
}) => {
    const isAdmin = variant === "admin"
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
        <Card variant="outlined" >
            <CardContent sx={{ padding: "0px !important" }}>
                <Stack direction={isAdmin ? "row" : "column"} >
                    <Box flex={1} py={2} pl={2} >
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
                            <Table sx={{ minWidth: isAdmin ? 400 : 700 }} aria-label="holdings report table">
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

                                    {!isAdmin ? (
                                        <>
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
                                        </>
                                    ) : adminData && (
                                        <>
                                            {/* BLOQUE 1: Market Value, Outstanding, Net Equity */}
                                            <TableRow className="row-totalizer" >
                                                <TableCell colSpan={3}>Market Value of Account</TableCell>
                                                <TableCell align="right">
                                                    {formatCurrency(adminData.metrics.marketValueAccount)}
                                                </TableCell>
                                            </TableRow>
                                            <TableRow className="row-totalizer" >
                                                <TableCell colSpan={3} sx={{ color: "error.main" }}>
                                                    Outstanding Financing Balance
                                                </TableCell>
                                                <TableCell align="right" sx={{ color: "error.main" }}>
                                                    {formatCurrency(adminData.metrics.outstandingFinancingBalance)}
                                                </TableCell>
                                            </TableRow>
                                            <TableRow className="row-totalizer block-divider" >
                                                <TableCell colSpan={3}>Net Equity at Market</TableCell>
                                                <TableCell align="right">
                                                    {formatCurrency(adminData.metrics.netEquityAtMarket)}
                                                </TableCell>
                                            </TableRow>

                                            {/* BLOQUE 2: Storage Revenue */}
                                            <TableRow className="row-totalizer" >
                                                <TableCell colSpan={3}>Gross Month to Date Storage Revenue</TableCell>
                                                <TableCell align="right">
                                                    {formatCurrency(adminData.metrics.grossMTDStorageRevenue)}
                                                </TableCell>
                                            </TableRow>
                                            <TableRow className="row-totalizer" >
                                                <TableCell colSpan={3} sx={{ color: "error.main" }}>
                                                    Intermediaries Storage Rebates
                                                </TableCell>
                                                <TableCell align="right" sx={{ color: "error.main" }}>
                                                    {formatCurrency(adminData.metrics.intermediariesStorageRebates)}
                                                </TableCell>
                                            </TableRow>
                                            <TableRow className="row-totalizer block-divider" >
                                                <TableCell colSpan={3}>Net Month to Date Storage Revenue</TableCell>
                                                <TableCell align="right">
                                                    {formatCurrency(adminData.metrics.netMTDStorageRevenue)}
                                                </TableCell>
                                            </TableRow>

                                            {/* BLOQUE 3: Interest Revenue */}
                                            <TableRow className="row-totalizer" >
                                                <TableCell colSpan={3}>Gross Month to Date Interest Revenue</TableCell>
                                                <TableCell align="right">
                                                    {formatCurrency(adminData.metrics.grossMTDInterestRevenue)}
                                                </TableCell>
                                            </TableRow>
                                            <TableRow className="row-totalizer" >
                                                <TableCell colSpan={3} sx={{ color: "error.main" }}>
                                                    Intermediaries Interest Rebates
                                                </TableCell>
                                                <TableCell align="right" sx={{ color: "error.main" }}>
                                                    {formatCurrency(adminData.metrics.intermediariesInterestRebates)}
                                                </TableCell>
                                            </TableRow>
                                            <TableRow className="row-totalizer" >
                                                <TableCell colSpan={3}>Net Month to Date Interest Revenue</TableCell>
                                                <TableCell align="right">
                                                    {formatCurrency(adminData.metrics.netMTDInterestRevenue)}
                                                </TableCell>
                                            </TableRow>
                                            <TableRow className="row-totalizer block-divider" >
                                                <TableCell colSpan={3} sx={{ fontWeight: 600 }}>
                                                    Total MTD (Net Storage + Net Interest) Revenue
                                                </TableCell>
                                                <TableCell align="right" sx={{ fontWeight: 600 }}>
                                                    {formatCurrency(adminData.metrics.totalMTDRevenue)}
                                                </TableCell>
                                            </TableRow>
                                        </>
                                    )}
                                </TableBody>
                            </Table>
                        </TableWrapper>
                    </Box>

                    {isAdmin && adminData && (
                        <Box flex={1}>
                            <AdminExtension adminData={adminData} />
                        </Box>
                    )}
                </Stack>
            </CardContent>
        </Card>
    )
}

export default HoldingsReport
