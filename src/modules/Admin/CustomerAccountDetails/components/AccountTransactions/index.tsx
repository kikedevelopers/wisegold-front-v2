import { Box, TableBody, TableHead, TableRow } from "@mui/material"
import {
    StyledTableContainer,
    StyledTable,
    HeaderGroupCell,
    SubHeaderCell,
    DataCell,
    NumericCell,
    DateCell,
    TypeCell,
    TotalRow,
} from "../styled/AccountTransactions.styled"
import { formatCurrency, formatNegativeInParentheses } from "@/utils/numbers"
import {
    transformMetalsTransactionsForTable,
    type TransactionDetailsTransformed,
} from "@/api/services/account/schemas/transactionDetailsByIdSchema"

interface AccountTransactionsProps {
    metals_transactions: TransactionDetailsTransformed["metals_transactions"]
}

const AccountTransactions = ({ metals_transactions }: AccountTransactionsProps) => {
    const rows = transformMetalsTransactionsForTable(metals_transactions)

    const lastRow = rows.at(-1)
    const totals = {
        total_cash_outflow: rows.reduce((acc, row) => acc + row.total_cash_outflow, 0),
        balances: {
            gold: lastRow?.balances.gold ?? 0,
            silver: lastRow?.balances.silver ?? 0,
            platinum: lastRow?.balances.platinum ?? 0,
            palladium: lastRow?.balances.palladium ?? 0,
        },
    }

    return (
        <Box>
            <StyledTableContainer>
                <StyledTable size="small">
                    <TableHead>
                        {/* First level - Group headers */}
                        <TableRow>
                            <HeaderGroupCell colSpan={6} align="center">
                                Transaction
                            </HeaderGroupCell>
                            <HeaderGroupCell colSpan={3} align="center">
                                Clearing Breakdown
                            </HeaderGroupCell>
                            <HeaderGroupCell colSpan={5} align="center">
                                Current Balances
                            </HeaderGroupCell>
                        </TableRow>
                        {/* Second level - Column headers */}
                        <TableRow>
                            {/* Transaction columns */}
                            <SubHeaderCell>Date</SubHeaderCell>
                            <SubHeaderCell>Trade ID</SubHeaderCell>
                            <SubHeaderCell>Product</SubHeaderCell>
                            <SubHeaderCell>Type</SubHeaderCell>
                            <SubHeaderCell align="right">Quantity</SubHeaderCell>
                            <SubHeaderCell align="right">Price</SubHeaderCell>
                            {/* Clearing Breakdown columns */}
                            <SubHeaderCell align="right">Product Settlement</SubHeaderCell>
                            <SubHeaderCell align="right">Intermediary Fees</SubHeaderCell>
                            <SubHeaderCell align="right">Total Cash Outflow</SubHeaderCell>
                            {/* Current Balances columns */}
                            <SubHeaderCell align="right">Gold</SubHeaderCell>
                            <SubHeaderCell align="right">Silver</SubHeaderCell>
                            <SubHeaderCell align="right">Platinum</SubHeaderCell>
                            <SubHeaderCell align="right">Palladium</SubHeaderCell>
                            <SubHeaderCell align="right">USD/OFB</SubHeaderCell>
                        </TableRow>
                    </TableHead>
                    <TableBody>
                        {rows.map((row, index) => (
                            <TableRow
                                key={row.id}
                                sx={{
                                    backgroundColor: index % 2 === 0 ? "#ffffff" : "#fafafa",
                                    "&:hover": {
                                        backgroundColor: "#f0f7ff",
                                    },
                                }}
                            >
                                {/* Transaction data */}
                                <DateCell>{row.date}</DateCell>
                                <DataCell>{row.trade_id}</DataCell>
                                <DataCell>{row.product}</DataCell>
                                <TypeCell>{row.type}</TypeCell>
                                <NumericCell>{row.quantity > 0 ? formatCurrency(row.quantity) : "-"}</NumericCell>
                                <NumericCell>{row.price > 0 ? formatCurrency(row.price, "USD") : "-"}</NumericCell>
                                {/* Clearing Breakdown data */}
                                <NumericCell>{row.product_settlement > 0 ? formatCurrency(row.product_settlement) : "-"}</NumericCell>
                                <NumericCell>{row.intermediary_fees > 0 ? formatCurrency(row.intermediary_fees) : "-"}</NumericCell>
                                <NumericCell>{row.total_cash_outflow > 0 ? formatCurrency(row.total_cash_outflow) : "-"}</NumericCell>
                                {/* Current Balances data */}
                                <NumericCell>{formatCurrency(row.balances.gold)}</NumericCell>
                                <NumericCell>{formatCurrency(row.balances.silver)}</NumericCell>
                                <NumericCell>{formatCurrency(row.balances.platinum)}</NumericCell>
                                <NumericCell>{formatCurrency(row.balances.palladium)}</NumericCell>
                                <NumericCell>{formatNegativeInParentheses(row.balances.usd_ofb)}</NumericCell>
                            </TableRow>
                        ))}
                        {/* Total Row */}
                        <TotalRow>
                            <DataCell colSpan={4}>Total</DataCell>
                            <NumericCell>-</NumericCell>
                            <NumericCell>-</NumericCell>
                            <NumericCell>-</NumericCell>
                            <NumericCell>-</NumericCell>
                            <NumericCell>{totals.total_cash_outflow > 0 ? formatCurrency(totals.total_cash_outflow) : "-"}</NumericCell>
                            <NumericCell>{formatCurrency(totals.balances.gold)}</NumericCell>
                            <NumericCell>{formatCurrency(totals.balances.silver)}</NumericCell>
                            <NumericCell>{formatCurrency(totals.balances.platinum)}</NumericCell>
                            <NumericCell>{formatCurrency(totals.balances.palladium)}</NumericCell>
                            <NumericCell>-</NumericCell>
                        </TotalRow>
                    </TableBody>
                </StyledTable>
            </StyledTableContainer>
        </Box>
    )
}

export default AccountTransactions
