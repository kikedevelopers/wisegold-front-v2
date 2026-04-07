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
import { useDayEndReport } from "../../hooks/useDayEndReport"

interface DepositInterestCreditProps {
    accountId: string
}

const DepositInterestCredit = ({ accountId }: DepositInterestCreditProps) => {
    const { data = [] } = useDayEndReport(accountId)

    const totals = data.reduce(
        (acc, row) => ({
            total_storage_fees: acc.total_storage_fees + row.total_storage.fees,
            total_storage_rebate: acc.total_storage_rebate + row.total_storage.rebate,
            interest_charges: acc.interest_charges + row.interest_charges.charges,
            interest_credit: acc.interest_credit + row.interest_charges.credit,
        }),
        {
            total_storage_fees: 0,
            total_storage_rebate: 0,
            interest_charges: 0,
            interest_credit: 0,
        }
    )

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
                            <SubHeaderCell>Date</SubHeaderCell>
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
                        {data.map((row, index) => (
                            <TableRow
                                key={row.id}
                                sx={{
                                    backgroundColor: index % 2 === 0 ? "#ffffff" : "#fafafa",
                                    "&:hover": {
                                        backgroundColor: "#f0f7ff",
                                    },
                                }}
                            >
                                <DateCell>{row.date}</DateCell>
                                <NumericCell>{formatQuantity(row.gold.quantity, "AU")}</NumericCell>
                                <NumericCell>{formatCurrency(row.gold.price)}</NumericCell>
                                <NumericCell>{formatCurrency(row.gold.market_value)}</NumericCell>
                                <NumericCell>{formatCurrency(row.gold.fees)}</NumericCell>
                                <DashCell>-</DashCell>
                                <NumericCell>{formatQuantity(row.silver.quantity, "AG")}</NumericCell>
                                <NumericCell>{formatCurrency(row.silver.price)}</NumericCell>
                                <NumericCell>{formatCurrency(row.silver.market_value)}</NumericCell>
                                <NumericCell>{formatCurrency(row.silver.fees)}</NumericCell>
                                <DashCell>-</DashCell>
                                <NumericCell>{formatQuantity(row.platinum.quantity, "PT")}</NumericCell>
                                <NumericCell>{formatCurrency(row.platinum.price)}</NumericCell>
                                <NumericCell>{formatCurrency(row.platinum.market_value)}</NumericCell>
                                <NumericCell>{formatCurrency(row.platinum.fees)}</NumericCell>
                                <DashCell>-</DashCell>
                                <NumericCell>{formatQuantity(row.palladium.quantity, "PD")}</NumericCell>
                                <NumericCell>{formatCurrency(row.palladium.price)}</NumericCell>
                                <NumericCell>{formatCurrency(row.palladium.market_value)}</NumericCell>
                                <NumericCell>{formatCurrency(row.palladium.fees)}</NumericCell>
                                <DashCell>-</DashCell>
                                <NumericCell>{formatCurrency(row.total_storage.fees)}</NumericCell>
                                <DashCell>-</DashCell>
                                <NumericCell>{formatCurrency(row.interest_charges.balance)}</NumericCell>
                                <NumericCell>{formatCurrency(row.interest_charges.charges)}</NumericCell>
                                <NumericCell>{formatCurrency(row.interest_charges.credit)}</NumericCell>
                                <DashCell>-</DashCell>
                            </TableRow>
                        ))}
                        <TableRow
                            sx={{
                                fontWeight: 700,
                            }}
                        >
                            <DateCell sx={{ fontWeight: 700 }}>Total</DateCell>
                            <DashCell></DashCell>
                            <DashCell></DashCell>
                            <DashCell></DashCell>
                            <DashCell></DashCell>
                            <DashCell></DashCell>
                            <DashCell></DashCell>
                            <DashCell></DashCell>
                            <DashCell></DashCell>
                            <DashCell></DashCell>
                            <DashCell></DashCell>
                            <DashCell></DashCell>
                            <DashCell></DashCell>
                            <DashCell></DashCell>
                            <DashCell></DashCell>
                            <DashCell></DashCell>
                            <DashCell></DashCell>
                            <DashCell></DashCell>
                            <DashCell></DashCell>
                            <DashCell></DashCell>
                            <DashCell></DashCell>
                            <NumericCell sx={{ fontWeight: 700 }}>{formatCurrency(totals.total_storage_fees)}</NumericCell>
                            <NumericCell sx={{ fontWeight: 700 }}>{formatCurrency(totals.total_storage_rebate)}</NumericCell>
                            <DashCell></DashCell>
                            <NumericCell sx={{ fontWeight: 700 }}>{formatCurrency(totals.interest_charges)}</NumericCell>
                            <NumericCell sx={{ fontWeight: 700 }}>{formatCurrency(totals.interest_credit)}</NumericCell>
                            <DashCell></DashCell>
                        </TableRow>
                    </TableBody>
                </StyledTable>
            </StyledTableContainer>
        </Box>
    )
}

export default DepositInterestCredit
