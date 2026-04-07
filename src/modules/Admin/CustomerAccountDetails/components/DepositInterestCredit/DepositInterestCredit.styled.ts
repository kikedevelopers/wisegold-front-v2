import { styled } from "@mui/material/styles"
import { TableCell, Paper, Table } from "@mui/material"

export const StyledTableContainer = styled(Paper)(({ theme }) => ({
    borderRadius: Number(theme.shape.borderRadius) * 2,
    boxShadow: "0 1px 3px rgba(0,0,0,0.1)",
    overflow: "hidden",
    border: `1px solid ${theme.palette.grey[200]}`,
}))

export const StyledTable = styled(Table)({
    borderCollapse: "collapse",
    tableLayout: "auto",
    minWidth: 2800,
})

export const MainHeaderCell = styled(TableCell)(({ theme }) => ({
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

export const MetalHeaderCell = styled(TableCell)(({ theme }) => ({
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

export const SubHeaderCell = styled(TableCell)(({ theme }) => ({
    backgroundColor: "#f8fafc",
    color: theme.palette.text.secondary,
    fontWeight: 500,
    fontSize: "0.65rem",
    borderBottom: `1px solid ${theme.palette.grey[200]}`,
    borderRight: `1px solid ${theme.palette.grey[100]}`,
    padding: theme.spacing(0.75, 1),
    textAlign: "left",
    whiteSpace: "nowrap",
    minWidth: 100,
}))

export const DataCell = styled(TableCell)(({ theme }) => ({
    fontSize: "0.7rem",
    borderBottom: `1px solid ${theme.palette.grey[100]}`,
    borderRight: `1px solid ${theme.palette.grey[50]}`,
    padding: theme.spacing(0.75, 1),
    color: theme.palette.text.primary,
    whiteSpace: "nowrap",
    minWidth: 100,
}))

export const NumericCell = styled(DataCell)({
    textAlign: "right",
    fontFamily: "'Roboto Mono', monospace",
})

export const DateCell = styled(DataCell)({
    color: "#6b7280",
    fontSize: "0.7rem",
    textAlign: "left",
    minWidth: 100,
})

export const DashCell = styled(NumericCell)({
    color: "#9ca3af",
})
