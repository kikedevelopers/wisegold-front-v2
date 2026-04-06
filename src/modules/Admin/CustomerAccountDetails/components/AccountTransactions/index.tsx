import { Box, Table, TableBody, TableCell, TableHead, TableRow, Paper } from "@mui/material"
import { styled } from "@mui/material/styles"

// Styled components following project architecture rules
const StyledTableContainer = styled(Paper)(({ theme }) => ({
    borderRadius: Number(theme.shape.borderRadius) * 2,
    boxShadow: "0 1px 3px rgba(0,0,0,0.1)",
    overflow: "hidden",
    border: `1px solid ${theme.palette.grey[200]}`,
}))

const StyledTable = styled(Table)({
    borderCollapse: "collapse",
})

const HeaderGroupCell = styled(TableCell)(({ theme }) => ({
    backgroundColor: "#f8fafc",
    color: theme.palette.text.primary,
    fontWeight: 600,
    fontSize: "0.75rem",
    letterSpacing: "0.025em",
    textTransform: "uppercase",
    borderBottom: `2px solid ${theme.palette.grey[300]}`,
    borderRight: `1px solid ${theme.palette.grey[200]}`,
    padding: theme.spacing(1.5, 2),
    textAlign: "center",
    whiteSpace: "nowrap",
}))

const SubHeaderCell = styled(TableCell)(({ theme }) => ({
    backgroundColor: "#f8fafc",
    color: theme.palette.text.secondary,
    fontWeight: 500,
    fontSize: "0.7rem",
    borderBottom: `1px solid ${theme.palette.grey[200]}`,
    borderRight: `1px solid ${theme.palette.grey[100]}`,
    padding: theme.spacing(1, 1.5),
    textAlign: "left",
    whiteSpace: "nowrap",
}))

const DataCell = styled(TableCell)(({ theme }) => ({
    fontSize: "0.75rem",
    borderBottom: `1px solid ${theme.palette.grey[100]}`,
    borderRight: `1px solid ${theme.palette.grey[50]}`,
    padding: theme.spacing(1, 1.5),
    color: theme.palette.text.primary,
    whiteSpace: "nowrap",
}))

const NumericCell = styled(DataCell)({
    textAlign: "right",
    fontFamily: "'Roboto Mono', monospace",
})

const DateCell = styled(DataCell)({
    color: "#6b7280",
    fontSize: "0.7rem",
})

const TypeCell = styled(DataCell)(({ theme }) => ({
    color: theme.palette.text.secondary,
    fontStyle: "italic",
}))

const TotalRow = styled(TableRow)(({ theme }) => ({
    backgroundColor: "#f1f5f9 !important",
    fontWeight: 600,
    "& .MuiTableCell-root": {
        borderTop: `2px solid ${theme.palette.grey[300]}`,
        borderBottom: "none",
        fontWeight: 600,
        fontSize: "0.75rem",
        color: theme.palette.text.primary,
    },
}))

interface Transaction {
    id: string
    date: string
    tradeId: string
    product: string
    type: string
    quantity: number
    price: number
    productSettlement: number
    intermediaryFees: number
    totalCashOutflow: number
    balances: {
        gold: number
        silver: number
        platinum: number
        palladium: number
        usdOfb: number
    }
}

const mockTransactions: Transaction[] = [
    {
        id: "1",
        date: "2025-11-08 10:25:30 (NY)",
        tradeId: "TXA202511080102046",
        product: "Cash (USD)",
        type: "Withdrawal",
        quantity: 200000,
        price: 0,
        productSettlement: 15750.0,
        intermediaryFees: 15750.0,
        totalCashOutflow: 15750.0,
        balances: {
            gold: 20495.83,
            silver: 20495.83,
            platinum: 20495.83,
            palladium: 20495.83,
            usdOfb: 20495.83,
        },
    },
    {
        id: "2",
        date: "2025-11-08 10:25:30 (NY)",
        tradeId: "TXA202511080102046",
        product: "Cash (USD)",
        type: "Withdrawal",
        quantity: 200000,
        price: 0,
        productSettlement: 15750.0,
        intermediaryFees: 15750.0,
        totalCashOutflow: 15750.0,
        balances: {
            gold: 20495.83,
            silver: 20495.83,
            platinum: 20495.83,
            palladium: 20495.83,
            usdOfb: 20495.83,
        },
    },
    {
        id: "3",
        date: "2025-11-08 10:25:30 (NY)",
        tradeId: "TXA202511080102046",
        product: "Cash (USD)",
        type: "Withdrawal",
        quantity: 200000,
        price: 0,
        productSettlement: 15750.0,
        intermediaryFees: 15750.0,
        totalCashOutflow: 15750.0,
        balances: {
            gold: 20495.83,
            silver: 20495.83,
            platinum: 20495.83,
            palladium: 20495.83,
            usdOfb: 20495.83,
        },
    },
    {
        id: "4",
        date: "2025-11-08 10:25:30 (NY)",
        tradeId: "TXA202511080102046",
        product: "Cash (USD)",
        type: "Withdrawal",
        quantity: 200000,
        price: 0,
        productSettlement: 15750.0,
        intermediaryFees: 15750.0,
        totalCashOutflow: 15750.0,
        balances: {
            gold: 20495.83,
            silver: 20495.83,
            platinum: 20495.83,
            palladium: 20495.83,
            usdOfb: 20495.83,
        },
    },
    {
        id: "5",
        date: "2025-11-08 10:25:30 (NY)",
        tradeId: "TXA202511080102046",
        product: "Cash (USD)",
        type: "Withdrawal",
        quantity: 200000,
        price: 0,
        productSettlement: 15750.0,
        intermediaryFees: 15750.0,
        totalCashOutflow: 15750.0,
        balances: {
            gold: 20495.83,
            silver: 20495.83,
            platinum: 20495.83,
            palladium: 20495.83,
            usdOfb: 20495.83,
        },
    },
    {
        id: "6",
        date: "2025-11-08 10:25:30 (NY)",
        tradeId: "TXA202511080102046",
        product: "Cash (USD)",
        type: "Withdrawal",
        quantity: 200000,
        price: 0,
        productSettlement: 15750.0,
        intermediaryFees: 15750.0,
        totalCashOutflow: 15750.0,
        balances: {
            gold: 20495.83,
            silver: 20495.83,
            platinum: 20495.83,
            palladium: 20495.83,
            usdOfb: 20495.83,
        },
    },
    {
        id: "7",
        date: "2025-11-08 10:25:30 (NY)",
        tradeId: "TXA202511080102046",
        product: "Cash (USD)",
        type: "Withdrawal",
        quantity: 200000,
        price: 0,
        productSettlement: 15750.0,
        intermediaryFees: 15750.0,
        totalCashOutflow: 15750.0,
        balances: {
            gold: 20495.83,
            silver: 20495.83,
            platinum: 20495.83,
            palladium: 20495.83,
            usdOfb: 20495.83,
        },
    },
    {
        id: "8",
        date: "2025-11-08 10:25:30 (NY)",
        tradeId: "TXA202511080102046",
        product: "Cash (USD)",
        type: "Withdrawal",
        quantity: 200000,
        price: 0,
        productSettlement: 15750.0,
        intermediaryFees: 15750.0,
        totalCashOutflow: 15750.0,
        balances: {
            gold: 20495.83,
            silver: 20495.83,
            platinum: 20495.83,
            palladium: 20495.83,
            usdOfb: 20495.83,
        },
    },
    {
        id: "9",
        date: "2025-11-08 10:25:30 (NY)",
        tradeId: "TXA202511080102046",
        product: "Cash (USD)",
        type: "Withdrawal",
        quantity: 200000,
        price: 0,
        productSettlement: 15750.0,
        intermediaryFees: 15750.0,
        totalCashOutflow: 15750.0,
        balances: {
            gold: 20495.83,
            silver: 20495.83,
            platinum: 20495.83,
            palladium: 20495.83,
            usdOfb: 20495.83,
        },
    },
    {
        id: "10",
        date: "2025-11-08 10:25:30 (NY)",
        tradeId: "TXA202511080102046",
        product: "Cash (USD)",
        type: "Withdrawal",
        quantity: 200000,
        price: 0,
        productSettlement: 15750.0,
        intermediaryFees: 15750.0,
        totalCashOutflow: 15750.0,
        balances: {
            gold: 20495.83,
            silver: 20495.83,
            platinum: 20495.83,
            palladium: 20495.83,
            usdOfb: 20495.83,
        },
    },
    {
        id: "11",
        date: "2025-11-08 10:25:30 (NY)",
        tradeId: "TXA202511080102046",
        product: "Cash (USD)",
        type: "Withdrawal",
        quantity: 200000,
        price: 0,
        productSettlement: 15750.0,
        intermediaryFees: 15750.0,
        totalCashOutflow: 15750.0,
        balances: {
            gold: 20495.83,
            silver: 20495.83,
            platinum: 20495.83,
            palladium: 20495.83,
            usdOfb: 20495.83,
        },
    },
    {
        id: "12",
        date: "2025-11-08 10:25:30 (NY)",
        tradeId: "TXA202511080102046",
        product: "Cash (USD)",
        type: "Withdrawal",
        quantity: 200000,
        price: 0,
        productSettlement: 15750.0,
        intermediaryFees: 15750.0,
        totalCashOutflow: 15750.0,
        balances: {
            gold: 20495.83,
            silver: 20495.83,
            platinum: 20495.83,
            palladium: 20495.83,
            usdOfb: 20495.83,
        },
    },
    {
        id: "13",
        date: "2025-11-08 10:25:30 (NY)",
        tradeId: "TXA202511080102046",
        product: "Cash (USD)",
        type: "Withdrawal",
        quantity: 200000,
        price: 0,
        productSettlement: 15750.0,
        intermediaryFees: 15750.0,
        totalCashOutflow: 15750.0,
        balances: {
            gold: 20495.83,
            silver: 20495.83,
            platinum: 20495.83,
            palladium: 20495.83,
            usdOfb: 20495.83,
        },
    },
]

const formatCurrency = (value: number): string => {
    return new Intl.NumberFormat("en-US", {
        style: "currency",
        currency: "USD",
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
    }).format(value)
}

const formatQuantity = (value: number): string => {
    return new Intl.NumberFormat("en-US", {
        style: "currency",
        currency: "USD",
        minimumFractionDigits: 3,
        maximumFractionDigits: 3,
    }).format(value)
}

const AccountTransactions = () => {
    // Calculate totals
    const totals = mockTransactions.reduce(
        (acc, transaction) => ({
            quantity: acc.quantity + transaction.quantity,
            price: acc.price + transaction.price,
            productSettlement: acc.productSettlement + transaction.productSettlement,
            intermediaryFees: acc.intermediaryFees + transaction.intermediaryFees,
            totalCashOutflow: acc.totalCashOutflow + transaction.totalCashOutflow,
            balances: {
                gold: acc.balances.gold + transaction.balances.gold,
                silver: acc.balances.silver + transaction.balances.silver,
                platinum: acc.balances.platinum + transaction.balances.platinum,
                palladium: acc.balances.palladium + transaction.balances.palladium,
                usdOfb: acc.balances.usdOfb + transaction.balances.usdOfb,
            },
        }),
        {
            quantity: 0,
            price: 0,
            productSettlement: 0,
            intermediaryFees: 0,
            totalCashOutflow: 0,
            balances: {
                gold: 0,
                silver: 0,
                platinum: 0,
                palladium: 0,
                usdOfb: 0,
            },
        }
    )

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
                        {mockTransactions.map((transaction, index) => (
                            <TableRow
                                key={transaction.id}
                                sx={{
                                    backgroundColor: index % 2 === 0 ? "#ffffff" : "#fafafa",
                                    "&:hover": {
                                        backgroundColor: "#f0f7ff",
                                    },
                                }}
                            >
                                {/* Transaction data */}
                                <DateCell>{transaction.date}</DateCell>
                                <DataCell>{transaction.tradeId}</DataCell>
                                <DataCell>{transaction.product}</DataCell>
                                <TypeCell>{transaction.type}</TypeCell>
                                <NumericCell>{formatQuantity(transaction.quantity)}</NumericCell>
                                <NumericCell>{formatCurrency(transaction.price)}</NumericCell>
                                {/* Clearing Breakdown data */}
                                <NumericCell>{formatCurrency(transaction.productSettlement)}</NumericCell>
                                <NumericCell>{formatCurrency(transaction.intermediaryFees)}</NumericCell>
                                <NumericCell>{formatCurrency(transaction.totalCashOutflow)}</NumericCell>
                                {/* Current Balances data */}
                                <NumericCell>{formatCurrency(transaction.balances.gold)}</NumericCell>
                                <NumericCell>{formatCurrency(transaction.balances.silver)}</NumericCell>
                                <NumericCell>{formatCurrency(transaction.balances.platinum)}</NumericCell>
                                <NumericCell>{formatCurrency(transaction.balances.palladium)}</NumericCell>
                                <NumericCell>{formatCurrency(transaction.balances.usdOfb)}</NumericCell>
                            </TableRow>
                        ))}
                        {/* Total Row */}
                        <TotalRow>
                            <DataCell colSpan={4}>Total</DataCell>
                            <NumericCell>{formatQuantity(totals.quantity)}</NumericCell>
                            <NumericCell>{formatCurrency(totals.price)}</NumericCell>
                            <NumericCell>{formatCurrency(totals.productSettlement)}</NumericCell>
                            <NumericCell>{formatCurrency(totals.intermediaryFees)}</NumericCell>
                            <NumericCell>{formatCurrency(totals.totalCashOutflow)}</NumericCell>
                            <NumericCell>{formatCurrency(totals.balances.gold)}</NumericCell>
                            <NumericCell>{formatCurrency(totals.balances.silver)}</NumericCell>
                            <NumericCell>{formatCurrency(totals.balances.platinum)}</NumericCell>
                            <NumericCell>{formatCurrency(totals.balances.palladium)}</NumericCell>
                            <NumericCell>{formatCurrency(totals.balances.usdOfb)}</NumericCell>
                        </TotalRow>
                    </TableBody>
                </StyledTable>
            </StyledTableContainer>
        </Box>
    )
}

export default AccountTransactions
