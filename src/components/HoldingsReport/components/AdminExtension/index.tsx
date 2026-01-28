import { type FC } from "react"
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableRow,
    Typography,
    Stack,
    Box,
    styled,
    alpha,
} from "@mui/material"
import type { AdminHoldingsData } from "../../types"
import { formatCurrency, formatPercent } from "@/utils/numbers"

interface AdminExtensionProps {
    adminData: AdminHoldingsData
}

const AdminTableWrapper = styled(Box)(({ theme }) => ({
    backgroundColor: alpha(theme.palette.brand["blue-700"], 0.05),
    "& .MuiTableRow-root": {
        "& td, & th": {
            padding: theme.spacing(1.5),
        },
    },
    "& .row-item": {
        "& .product-name": {
            height: "30px",
            fontWeight: 600,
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

const AdminExtension: FC<AdminExtensionProps> = ({ adminData }) => {
    const { rows, metrics } = adminData

    return (
        <AdminTableWrapper py={2} pr={2} >
            <Stack spacing={1} mb={4} ml={2} >
                <Typography variant="h6" fontWeight={600}>
                    Live Quotes
                </Typography>
                <Typography variant="body2" color="text.secondary">
                    Detailed report showing the composition of your metal
                </Typography>
            </Stack>

            <Table sx={{ minWidth: 400 }} aria-label="admin holdings extension table">
                <TableHead>
                    <TableRow>
                        <TableCell>Live</TableCell>
                        <TableCell align="right">Previous</TableCell>
                        <TableCell align="right">Change</TableCell>
                        <TableCell align="right">Change %</TableCell>
                    </TableRow>
                </TableHead>
                <TableBody>
                    {rows.map((row, index) => (
                        <TableRow key={`admin-${row.productKey}-${index}`} className="row-item">
                            <TableCell className="product-name">{formatCurrency(row.live)}</TableCell>
                            <TableCell align="right">{formatCurrency(row.previous)}</TableCell>
                            <TableCell align="right" sx={{ color: row.change >= 0 ? "success.main" : "error.main" }}>
                                {row.change >= 0 ? "+" : ""}{formatCurrency(row.change)}
                            </TableCell>
                            <TableCell align="right" sx={{ color: row.changePercent >= 0 ? "success.main" : "error.main" }}>
                                {row.changePercent >= 0 ? "+" : ""}{formatPercent(row.changePercent)}
                            </TableCell>
                        </TableRow>
                    ))}

                    <TableRow>
                        <TableCell colSpan={4} sx={{ pt: ({ spacing }) => `${spacing(2)} !important`, pb: ({ spacing }) => `${spacing(2)} !important`, border: "none" }}>
                            <Stack height={"51px"} />
                        </TableCell>
                    </TableRow>

                    {/* BLOQUE 1: Market Value, Outstanding, Net Equity */}
                    <TableRow className="row-totalizer">
                        <TableCell>{formatCurrency(metrics.marketValueAccount)}</TableCell>
                        <TableCell colSpan={3} />
                    </TableRow>
                    <TableRow className="row-totalizer">
                        <TableCell sx={{ color: "error.main" }}>{formatCurrency(metrics.outstandingFinancingBalance)}</TableCell>
                        <TableCell colSpan={3} />
                    </TableRow>
                    <TableRow className="row-totalizer block-divider">
                        <TableCell>{formatCurrency(metrics.netEquityAtMarket)}</TableCell>
                        <TableCell colSpan={3} />
                    </TableRow>

                    {/* BLOQUE 2: Storage Revenue */}
                    <TableRow className="row-totalizer">
                        <TableCell>{formatCurrency(metrics.grossMTDStorageRevenue)}</TableCell>
                        <TableCell colSpan={3} />
                    </TableRow>
                    <TableRow className="row-totalizer">
                        <TableCell sx={{ color: "error.main" }}>{formatCurrency(metrics.intermediariesStorageRebates)}</TableCell>
                        <TableCell colSpan={3} />
                    </TableRow>
                    <TableRow className="row-totalizer block-divider">
                        <TableCell>{formatCurrency(metrics.netMTDStorageRevenue)}</TableCell>
                        <TableCell colSpan={3} />
                    </TableRow>

                    {/* BLOQUE 3: Interest Revenue */}
                    <TableRow className="row-totalizer">
                        <TableCell>{formatCurrency(metrics.grossMTDInterestRevenue)}</TableCell>
                        <TableCell colSpan={3} />
                    </TableRow>
                    <TableRow className="row-totalizer">
                        <TableCell sx={{ color: "error.main" }}>{formatCurrency(metrics.intermediariesInterestRebates)}</TableCell>
                        <TableCell colSpan={3} />
                    </TableRow>
                    <TableRow className="row-totalizer">
                        <TableCell>{formatCurrency(metrics.netMTDInterestRevenue)}</TableCell>
                        <TableCell colSpan={3} />
                    </TableRow>
                    <TableRow className="row-totalizer block-divider">
                        <TableCell sx={{ fontWeight: 600 }}>{formatCurrency(metrics.totalMTDRevenue)}</TableCell>
                        <TableCell colSpan={3} />
                    </TableRow>
                </TableBody>
            </Table>
        </AdminTableWrapper>
    )
}

export default AdminExtension
