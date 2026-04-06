import { Box, Table, TableBody, TableCell, TableHead, TableRow, Paper } from "@mui/material"
import { styled } from "@mui/material/styles"

const StyledTableContainer = styled(Paper)(({ theme }) => ({
    borderRadius: Number(theme.shape.borderRadius) * 2,
    boxShadow: "0 1px 3px rgba(0,0,0,0.1)",
    overflow: "hidden",
    border: `1px solid ${theme.palette.grey[200]}`,
}))

const StyledTable = styled(Table)({
    borderCollapse: "collapse",
    tableLayout: "fixed",
    minWidth: 1800,
})

const MainHeaderCell = styled(TableCell)(({ theme }) => ({
    backgroundColor: "#f1f5f9",
    color: theme.palette.text.primary,
    fontWeight: 700,
    fontSize: "0.75rem",
    letterSpacing: "0.025em",
    textTransform: "uppercase",
    borderBottom: `2px solid ${theme.palette.grey[300]}`,
    borderRight: `1px solid ${theme.palette.grey[200]}`,
    padding: theme.spacing(1, 1.5),
    textAlign: "center",
    whiteSpace: "nowrap",
}))

const MetalHeaderCell = styled(TableCell)(({ theme }) => ({
    backgroundColor: "#f8fafc",
    color: theme.palette.text.primary,
    fontWeight: 600,
    fontSize: "0.7rem",
    letterSpacing: "0.02em",
    textTransform: "uppercase",
    borderBottom: `1px solid ${theme.palette.grey[200]}`,
    borderRight: `1px solid ${theme.palette.grey[200]}`,
    padding: theme.spacing(0.75, 1),
    textAlign: "center",
    whiteSpace: "nowrap",
}))

const SubHeaderCell = styled(TableCell)(({ theme }) => ({
    backgroundColor: "#f8fafc",
    color: theme.palette.text.secondary,
    fontWeight: 500,
    fontSize: "0.65rem",
    borderBottom: `1px solid ${theme.palette.grey[200]}`,
    borderRight: `1px solid ${theme.palette.grey[100]}`,
    padding: theme.spacing(0.75, 1),
    textAlign: "left",
    whiteSpace: "nowrap",
}))

const DataCell = styled(TableCell)(({ theme }) => ({
    fontSize: "0.7rem",
    borderBottom: `1px solid ${theme.palette.grey[100]}`,
    borderRight: `1px solid ${theme.palette.grey[50]}`,
    padding: theme.spacing(0.75, 1),
    color: theme.palette.text.primary,
    whiteSpace: "nowrap",
    overflow: "hidden",
    textOverflow: "ellipsis",
}))

const NumericCell = styled(DataCell)({
    textAlign: "right",
    fontFamily: "'Roboto Mono', monospace",
})

const DateCell = styled(DataCell)({
    color: "#6b7280",
    fontSize: "0.7rem",
    textAlign: "left",
})

const DashCell = styled(NumericCell)({
    color: "#9ca3af",
})

interface StorageFeeRow {
    id: string
    date: string
    gold: {
        quantity: number
        price: number
        marketValue: number
        fees: number
        rebate: number
    }
    silver: {
        quantity: number
        price: number
        marketValue: number
        fees: number
        rebate: number
    }
    platinum: {
        quantity: number
        price: number
        marketValue: number
        fees: number
        rebate: number
    }
    palladium: {
        quantity: number
        price: number
        marketValue: number
        fees: number
        rebate: number
    }
    totalStorage: {
        fees: number
        rebate: number
    }
    interestCharges: {
        balance: number
        charges: number
        credit: number
        rebate: number
    }
}

const mockData: StorageFeeRow[] = [
    {
        id: "1",
        date: "2025-11-08",
        gold: { quantity: 0.0, price: 5111.77, marketValue: 0, fees: 0, rebate: 0 },
        silver: { quantity: 0.0, price: 5111.77, marketValue: 0, fees: 0, rebate: 0 },
        platinum: { quantity: 0.0, price: 5111.77, marketValue: 0, fees: 0, rebate: 0 },
        palladium: { quantity: 0.0, price: 5111.77, marketValue: 0, fees: 0, rebate: 0 },
        totalStorage: { fees: 6.93, rebate: 0 },
        interestCharges: { balance: 85337.99, charges: 0, credit: 3.52, rebate: 0 },
    },
    {
        id: "2",
        date: "2025-11-08",
        gold: { quantity: 0.0, price: 5111.77, marketValue: 0, fees: 0, rebate: 0 },
        silver: { quantity: 0.0, price: 5111.77, marketValue: 0, fees: 0, rebate: 0 },
        platinum: { quantity: 0.0, price: 5111.77, marketValue: 0, fees: 0, rebate: 0 },
        palladium: { quantity: 0.0, price: 5111.77, marketValue: 0, fees: 0, rebate: 0 },
        totalStorage: { fees: 6.93, rebate: 0 },
        interestCharges: { balance: 85337.99, charges: 0, credit: 3.52, rebate: 0 },
    },
    {
        id: "3",
        date: "2025-11-08",
        gold: { quantity: 0.0, price: 5111.77, marketValue: 0, fees: 0, rebate: 0 },
        silver: { quantity: 0.0, price: 5111.77, marketValue: 0, fees: 0, rebate: 0 },
        platinum: { quantity: 0.0, price: 5111.77, marketValue: 0, fees: 0, rebate: 0 },
        palladium: { quantity: 0.0, price: 5111.77, marketValue: 0, fees: 0, rebate: 0 },
        totalStorage: { fees: 6.93, rebate: 0 },
        interestCharges: { balance: 85337.99, charges: 0, credit: 3.52, rebate: 0 },
    },
    {
        id: "4",
        date: "2025-11-08",
        gold: { quantity: 0.0, price: 5111.77, marketValue: 0, fees: 0, rebate: 0 },
        silver: { quantity: 0.0, price: 5111.77, marketValue: 0, fees: 0, rebate: 0 },
        platinum: { quantity: 0.0, price: 5111.77, marketValue: 0, fees: 0, rebate: 0 },
        palladium: { quantity: 0.0, price: 5111.77, marketValue: 0, fees: 0, rebate: 0 },
        totalStorage: { fees: 6.93, rebate: 0 },
        interestCharges: { balance: 85337.99, charges: 0, credit: 3.52, rebate: 0 },
    },
    {
        id: "5",
        date: "2025-11-08",
        gold: { quantity: 0.0, price: 5111.77, marketValue: 0, fees: 0, rebate: 0 },
        silver: { quantity: 0.0, price: 5111.77, marketValue: 0, fees: 0, rebate: 0 },
        platinum: { quantity: 0.0, price: 5111.77, marketValue: 0, fees: 0, rebate: 0 },
        palladium: { quantity: 0.0, price: 5111.77, marketValue: 0, fees: 0, rebate: 0 },
        totalStorage: { fees: 6.93, rebate: 0 },
        interestCharges: { balance: 85337.99, charges: 0, credit: 3.52, rebate: 0 },
    },
    {
        id: "6",
        date: "2025-11-08",
        gold: { quantity: 0.0, price: 5111.77, marketValue: 0, fees: 0, rebate: 0 },
        silver: { quantity: 0.0, price: 5111.77, marketValue: 0, fees: 0, rebate: 0 },
        platinum: { quantity: 0.0, price: 5111.77, marketValue: 0, fees: 0, rebate: 0 },
        palladium: { quantity: 0.0, price: 5111.77, marketValue: 0, fees: 0, rebate: 0 },
        totalStorage: { fees: 6.93, rebate: 0 },
        interestCharges: { balance: 85337.99, charges: 0, credit: 3.52, rebate: 0 },
    },
    {
        id: "7",
        date: "2025-11-08",
        gold: { quantity: 0.0, price: 5111.77, marketValue: 0, fees: 0, rebate: 0 },
        silver: { quantity: 0.0, price: 5111.77, marketValue: 0, fees: 0, rebate: 0 },
        platinum: { quantity: 0.0, price: 5111.77, marketValue: 0, fees: 0, rebate: 0 },
        palladium: { quantity: 0.0, price: 5111.77, marketValue: 0, fees: 0, rebate: 0 },
        totalStorage: { fees: 6.93, rebate: 0 },
        interestCharges: { balance: 85337.99, charges: 0, credit: 3.52, rebate: 0 },
    },
    {
        id: "8",
        date: "2025-11-08",
        gold: { quantity: 0.0, price: 5111.77, marketValue: 0, fees: 0, rebate: 0 },
        silver: { quantity: 0.0, price: 5111.77, marketValue: 0, fees: 0, rebate: 0 },
        platinum: { quantity: 0.0, price: 5111.77, marketValue: 0, fees: 0, rebate: 0 },
        palladium: { quantity: 0.0, price: 5111.77, marketValue: 0, fees: 0, rebate: 0 },
        totalStorage: { fees: 6.93, rebate: 0 },
        interestCharges: { balance: 85337.99, charges: 0, credit: 3.52, rebate: 0 },
    },
    {
        id: "9",
        date: "2025-11-08",
        gold: { quantity: 0.0, price: 5111.77, marketValue: 0, fees: 0, rebate: 0 },
        silver: { quantity: 0.0, price: 5111.77, marketValue: 0, fees: 0, rebate: 0 },
        platinum: { quantity: 0.0, price: 5111.77, marketValue: 0, fees: 0, rebate: 0 },
        palladium: { quantity: 0.0, price: 5111.77, marketValue: 0, fees: 0, rebate: 0 },
        totalStorage: { fees: 6.93, rebate: 0 },
        interestCharges: { balance: 85337.99, charges: 0, credit: 3.52, rebate: 0 },
    },
    {
        id: "10",
        date: "2025-11-08",
        gold: { quantity: 0.0, price: 5111.77, marketValue: 0, fees: 0, rebate: 0 },
        silver: { quantity: 0.0, price: 5111.77, marketValue: 0, fees: 0, rebate: 0 },
        platinum: { quantity: 0.0, price: 5111.77, marketValue: 0, fees: 0, rebate: 0 },
        palladium: { quantity: 0.0, price: 5111.77, marketValue: 0, fees: 0, rebate: 0 },
        totalStorage: { fees: 6.93, rebate: 0 },
        interestCharges: { balance: 85337.99, charges: 0, credit: 3.52, rebate: 0 },
    },
    {
        id: "11",
        date: "2025-11-08",
        gold: { quantity: 0.0, price: 5111.77, marketValue: 0, fees: 0, rebate: 0 },
        silver: { quantity: 0.0, price: 5111.77, marketValue: 0, fees: 0, rebate: 0 },
        platinum: { quantity: 0.0, price: 5111.77, marketValue: 0, fees: 0, rebate: 0 },
        palladium: { quantity: 0.0, price: 5111.77, marketValue: 0, fees: 0, rebate: 0 },
        totalStorage: { fees: 6.93, rebate: 0 },
        interestCharges: { balance: 85337.99, charges: 0, credit: 3.52, rebate: 0 },
    },
    {
        id: "12",
        date: "2025-11-08",
        gold: { quantity: 0.0, price: 5111.77, marketValue: 0, fees: 0, rebate: 0 },
        silver: { quantity: 0.0, price: 5111.77, marketValue: 0, fees: 0, rebate: 0 },
        platinum: { quantity: 0.0, price: 5111.77, marketValue: 0, fees: 0, rebate: 0 },
        palladium: { quantity: 0.0, price: 5111.77, marketValue: 0, fees: 0, rebate: 0 },
        totalStorage: { fees: 6.93, rebate: 0 },
        interestCharges: { balance: 85337.99, charges: 0, credit: 3.52, rebate: 0 },
    },
    {
        id: "13",
        date: "2025-11-08",
        gold: { quantity: 0.0, price: 5111.77, marketValue: 0, fees: 0, rebate: 0 },
        silver: { quantity: 0.0, price: 5111.77, marketValue: 0, fees: 0, rebate: 0 },
        platinum: { quantity: 0.0, price: 5111.77, marketValue: 0, fees: 0, rebate: 0 },
        palladium: { quantity: 0.0, price: 5111.77, marketValue: 0, fees: 0, rebate: 0 },
        totalStorage: { fees: 6.93, rebate: 0 },
        interestCharges: { balance: 85337.99, charges: 0, credit: 3.52, rebate: 0 },
    },
]

const formatCurrency = (value: number): string => {
    if (value === 0) return "$0"
    return new Intl.NumberFormat("en-US", {
        style: "currency",
        currency: "USD",
        minimumFractionDigits: 0,
        maximumFractionDigits: 0,
    }).format(value)
}

const formatPrice = (value: number): string => {
    return new Intl.NumberFormat("en-US", {
        style: "currency",
        currency: "USD",
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
    }).format(value)
}

const formatQuantity = (value: number): string => {
    return new Intl.NumberFormat("en-US", {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
    }).format(value)
}

const formatSmallCurrency = (value: number): string => {
    if (value === 0) return "$0"
    return new Intl.NumberFormat("en-US", {
        style: "currency",
        currency: "USD",
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
    }).format(value)
}

const DepositInterestCredit = () => {
    return (
        <Box sx={{ overflowX: "auto" }}>
            <StyledTableContainer>
                <StyledTable size="small">
                    <TableHead>
                        <TableRow>
                            <MainHeaderCell colSpan={21} align="center">
                                Storage Fees
                            </MainHeaderCell>
                            <MainHeaderCell colSpan={4} align="center">
                                Interest Charges
                            </MainHeaderCell>
                        </TableRow>
                        <TableRow>
                            <MetalHeaderCell sx={{ width: 80 }}>Date</MetalHeaderCell>
                            <MetalHeaderCell colSpan={5}>Gold</MetalHeaderCell>
                            <MetalHeaderCell colSpan={5}>Silver</MetalHeaderCell>
                            <MetalHeaderCell colSpan={5}>Platinum</MetalHeaderCell>
                            <MetalHeaderCell colSpan={5}>Palladium</MetalHeaderCell>
                            <MetalHeaderCell colSpan={2}>Total Storage</MetalHeaderCell>
                            <MetalHeaderCell colSpan={4}>USD / (OFB)</MetalHeaderCell>
                        </TableRow>
                        <TableRow>
                            <SubHeaderCell sx={{ width: 80 }}>Date</SubHeaderCell>
                            <SubHeaderCell align="right">Quantity</SubHeaderCell>
                            <SubHeaderCell align="right">Price</SubHeaderCell>
                            <SubHeaderCell align="right">Market Value</SubHeaderCell>
                            <SubHeaderCell align="right">Fees</SubHeaderCell>
                            <SubHeaderCell align="right">Rebate</SubHeaderCell>
                            <SubHeaderCell align="right">Quantity</SubHeaderCell>
                            <SubHeaderCell align="right">Price</SubHeaderCell>
                            <SubHeaderCell align="right">Market Value</SubHeaderCell>
                            <SubHeaderCell align="right">Fees</SubHeaderCell>
                            <SubHeaderCell align="right">Rebate</SubHeaderCell>
                            <SubHeaderCell align="right">Quantity</SubHeaderCell>
                            <SubHeaderCell align="right">Price</SubHeaderCell>
                            <SubHeaderCell align="right">Market Value</SubHeaderCell>
                            <SubHeaderCell align="right">Fees</SubHeaderCell>
                            <SubHeaderCell align="right">Rebate</SubHeaderCell>
                            <SubHeaderCell align="right">Quantity</SubHeaderCell>
                            <SubHeaderCell align="right">Price</SubHeaderCell>
                            <SubHeaderCell align="right">Market Value</SubHeaderCell>
                            <SubHeaderCell align="right">Fees</SubHeaderCell>
                            <SubHeaderCell align="right">Rebate</SubHeaderCell>
                            <SubHeaderCell align="right">Fees</SubHeaderCell>
                            <SubHeaderCell align="right">Rebate</SubHeaderCell>
                            <SubHeaderCell align="right">Balance</SubHeaderCell>
                            <SubHeaderCell align="right">Charges</SubHeaderCell>
                            <SubHeaderCell align="right">Credit</SubHeaderCell>
                            <SubHeaderCell align="right">Rebate</SubHeaderCell>
                        </TableRow>
                    </TableHead>
                    <TableBody>
                        {mockData.map((row, index) => (
                            <TableRow
                                key={row.id}
                                sx={{
                                    backgroundColor: index % 2 === 0 ? "#ffffff" : "#fafafa",
                                    "&:hover": {
                                        backgroundColor: "#f0f7ff",
                                    },
                                }}
                            >
                                <DateCell sx={{ width: 80 }}>{row.date}</DateCell>
                                <NumericCell>{formatQuantity(row.gold.quantity)}</NumericCell>
                                <NumericCell>{formatPrice(row.gold.price)}</NumericCell>
                                <NumericCell>{formatCurrency(row.gold.marketValue)}</NumericCell>
                                <NumericCell>{formatCurrency(row.gold.fees)}</NumericCell>
                                <DashCell>-</DashCell>
                                <NumericCell>{formatQuantity(row.silver.quantity)}</NumericCell>
                                <NumericCell>{formatPrice(row.silver.price)}</NumericCell>
                                <NumericCell>{formatCurrency(row.silver.marketValue)}</NumericCell>
                                <NumericCell>{formatCurrency(row.silver.fees)}</NumericCell>
                                <DashCell>-</DashCell>
                                <NumericCell>{formatQuantity(row.platinum.quantity)}</NumericCell>
                                <NumericCell>{formatPrice(row.platinum.price)}</NumericCell>
                                <NumericCell>{formatCurrency(row.platinum.marketValue)}</NumericCell>
                                <NumericCell>{formatCurrency(row.platinum.fees)}</NumericCell>
                                <DashCell>-</DashCell>
                                <NumericCell>{formatQuantity(row.palladium.quantity)}</NumericCell>
                                <NumericCell>{formatPrice(row.palladium.price)}</NumericCell>
                                <NumericCell>{formatCurrency(row.palladium.marketValue)}</NumericCell>
                                <NumericCell>{formatCurrency(row.palladium.fees)}</NumericCell>
                                <DashCell>-</DashCell>
                                <NumericCell>{formatSmallCurrency(row.totalStorage.fees)}</NumericCell>
                                <DashCell>-</DashCell>
                                <NumericCell>{formatSmallCurrency(row.interestCharges.balance)}</NumericCell>
                                <NumericCell>{formatSmallCurrency(row.interestCharges.charges)}</NumericCell>
                                <NumericCell>{formatSmallCurrency(row.interestCharges.credit)}</NumericCell>
                                <DashCell>-</DashCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </StyledTable>
            </StyledTableContainer>
        </Box>
    )
}

export default DepositInterestCredit
