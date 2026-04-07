import { Paper, Table, TableCell, TableRow } from "@mui/material"
import { styled } from "@mui/material/styles"

export const StyledTableContainer = styled(Paper)(({ theme }) => ({
    borderRadius: Number(theme.shape.borderRadius) * 2,
    boxShadow: "0 1px 3px rgba(0,0,0,0.1)",
    overflow: "hidden",
    border: `1px solid ${theme.palette.grey[200]}`,
}))

export const StyledTable = styled(Table)({
    borderCollapse: "collapse",
})

export const HeaderGroupCell = styled(TableCell)(({ theme }) => ({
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

export const SubHeaderCell = styled(TableCell)(({ theme }) => ({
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

export const DataCell = styled(TableCell)(({ theme }) => ({
    fontSize: "0.75rem",
    borderBottom: `1px solid ${theme.palette.grey[100]}`,
    borderRight: `1px solid ${theme.palette.grey[50]}`,
    padding: theme.spacing(1, 1.5),
    color: theme.palette.text.primary,
    whiteSpace: "nowrap",
}))

export const NumericCell = styled(DataCell)({
    textAlign: "right",
    fontFamily: "'Roboto Mono', monospace",
})

export const DateCell = styled(DataCell)({
    color: "#6b7280",
    fontSize: "0.7rem",
})

export const TypeCell = styled(DataCell)(({ theme }) => ({
    color: theme.palette.text.secondary,
    fontStyle: "italic",
}))

export const TotalRow = styled(TableRow)(({ theme }) => ({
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
