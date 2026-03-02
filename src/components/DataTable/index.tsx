import {
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TableRow,
    styled,
    Box,
    Typography,
    Skeleton,
    Stack,
} from "@mui/material"
import type { ReactNode } from "react"

const TableWrapper = styled(TableContainer)(({ theme }) => ({
    border: "none",
    overflow: "hidden",
    "& .MuiTableHead-root": {
        backgroundColor: "transparent",
        "& .MuiTableCell-root": {
            fontWeight: 500,
            fontSize: "0.875rem",
            color: theme.palette.text.primary,
            borderBottom: `1px solid ${theme.palette.divider}`,
            padding: theme.spacing(2),
        },
    },
    "& .MuiTableBody-root": {
        "& .MuiTableRow-root": {
            "&:hover": {
                backgroundColor: theme.palette.action.hover,
            },
            "& .MuiTableCell-root": {
                borderBottom: `1px solid ${theme.palette.divider}`,
                padding: theme.spacing(2),
                fontSize: "0.875rem",
            },
            "&:last-child .MuiTableCell-root": {
                borderBottom: "none",
            },
        },
    },
}))

export interface DataTableColumn<T> {
    key: string
    label: string
    align?: "left" | "center" | "right"
    render?: (row: T) => ReactNode
}

interface DataTableProps<T> {
    columns: DataTableColumn<T>[]
    data: T[]
    isLoading?: boolean
    error?: Error | null
    emptyMessage?: string
    getRowKey: (row: T) => string | number
    minWidth?: number
}

export const DataTable = <T,>({
    columns,
    data,
    isLoading = false,
    error = null,
    emptyMessage = "No data available",
    getRowKey,
    minWidth = 700,
}: DataTableProps<T>) => {
    if (isLoading) {
        return (
            <Stack spacing={1}>
                {[1, 2, 3, 4, 5].map((i) => (
                    <Skeleton key={i} variant="rectangular" height={60} />
                ))}
            </Stack>
        )
    }

    if (error) {
        return (
            <Box py={4} textAlign="center">
                <Typography color="error">Error loading data. Please try again.</Typography>
            </Box>
        )
    }

    return (
        <TableWrapper>
            <Table sx={{ minWidth }} aria-label="data table">
                <TableHead>
                    <TableRow>
                        {columns.map((column) => (
                            <TableCell key={column.key} align={column.align || "left"}>
                                {column.label}
                            </TableCell>
                        ))}
                    </TableRow>
                </TableHead>
                <TableBody>
                    {data.length === 0 ? (
                        <TableRow>
                            <TableCell colSpan={columns.length} align="center">
                                <Box py={4}>
                                    <Typography color="text.secondary">{emptyMessage}</Typography>
                                </Box>
                            </TableCell>
                        </TableRow>
                    ) : (
                        data.map((row) => (
                            <TableRow key={getRowKey(row)}>
                                {columns.map((column) => (
                                    <TableCell key={column.key} align={column.align || "left"}>
                                        {column.render ? column.render(row) : null}
                                    </TableCell>
                                ))}
                            </TableRow>
                        ))
                    )}
                </TableBody>
            </Table>
        </TableWrapper>
    )
}
