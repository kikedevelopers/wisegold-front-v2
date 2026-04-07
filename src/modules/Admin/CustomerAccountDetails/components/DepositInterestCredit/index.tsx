import { Box, TableBody, TableHead, TableRow } from "@mui/material"
import { formatCurrency, formatQuantity } from "@/utils/numbers"
import {
    StyledTableContainer,
    StyledTable,
    MainHeaderCell,
    MetalHeaderCell,
    SubHeaderCell,
    NumericCell,
    DateCell,
    DashCell,
} from "./DepositInterestCredit.styled"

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

const DepositInterestCredit = () => {
    // Use formatPrice alias for consistency with existing usage
    const formatPrice = (value: number): string => formatCurrency(value)
    return (
        <Box sx={{ width: "100%", pb: 1 }}>
            <StyledTableContainer sx={{ minWidth: 1200, overflowX: "auto", }}>
                <StyledTable size="small">
                    <TableHead>
                        <TableRow>
                            <MainHeaderCell colSpan={21} align="center">
                                Storage Fees
                            </MainHeaderCell>
                            <MainHeaderCell colSpan={6} align="center">
                                Interest Charges
                            </MainHeaderCell>
                        </TableRow>
                        <TableRow>
                            <MetalHeaderCell colSpan={6}>Gold</MetalHeaderCell>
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
                                <NumericCell>{formatQuantity(row.gold.quantity, "AU")}</NumericCell>
                                <NumericCell>{formatPrice(row.gold.price)}</NumericCell>
                                <NumericCell>{formatCurrency(row.gold.marketValue)}</NumericCell>
                                <NumericCell>{formatCurrency(row.gold.fees)}</NumericCell>
                                <DashCell>-</DashCell>
                                <NumericCell>{formatQuantity(row.silver.quantity, "AG")}</NumericCell>
                                <NumericCell>{formatPrice(row.silver.price)}</NumericCell>
                                <NumericCell>{formatCurrency(row.silver.marketValue)}</NumericCell>
                                <NumericCell>{formatCurrency(row.silver.fees)}</NumericCell>
                                <DashCell>-</DashCell>
                                <NumericCell>{formatQuantity(row.platinum.quantity, "PT")}</NumericCell>
                                <NumericCell>{formatPrice(row.platinum.price)}</NumericCell>
                                <NumericCell>{formatCurrency(row.platinum.marketValue)}</NumericCell>
                                <NumericCell>{formatCurrency(row.platinum.fees)}</NumericCell>
                                <DashCell>-</DashCell>
                                <NumericCell>{formatQuantity(row.palladium.quantity, "PD")}</NumericCell>
                                <NumericCell>{formatPrice(row.palladium.price)}</NumericCell>
                                <NumericCell>{formatCurrency(row.palladium.marketValue)}</NumericCell>
                                <NumericCell>{formatCurrency(row.palladium.fees)}</NumericCell>
                                <DashCell>-</DashCell>
                                <NumericCell>{formatCurrency(row.totalStorage.fees)}</NumericCell>
                                <DashCell>-</DashCell>
                                <NumericCell>{formatCurrency(row.interestCharges.balance)}</NumericCell>
                                <NumericCell>{formatCurrency(row.interestCharges.charges)}</NumericCell>
                                <NumericCell>{formatCurrency(row.interestCharges.credit)}</NumericCell>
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
