import { Table, TableBody, TableCell, TableRow, Typography, Box } from "@mui/material"

interface InfoTableRow {
    label: string
    value: React.ReactNode
}

interface InfoTableProps {
    title?: string
    rows: InfoTableRow[]
}

const InfoTable = ({ title, rows }: InfoTableProps) => {
    return (
        <Box>
            {title && (
                <Typography variant="subtitle2" fontWeight="bold" mb={1}>
                    {title}
                </Typography>
            )}
            <Table
                size="small"
                sx={{
                    borderRadius: 2,
                    overflow: "hidden",
                    backgroundColor: "#F5F5F8",
                    "& .MuiTableCell-root": {
                        border: "none",
                        borderBottom: "1px solid #E5E7EB",
                        py: 1.25,
                        px: 2,
                    },
                    "& .MuiTableRow-root:last-of-type .MuiTableCell-root": {
                        borderBottom: "none",
                    },
                }}
            >
                <TableBody>
                    {rows.map((row, index) => (
                        <TableRow key={index}>
                            <TableCell
                                sx={{
                                    width: "50%",
                                    fontSize: "0.875rem",
                                    textAlign: "left",
                                    color: "#6B7280",
                                }}
                            >
                                {row.label}
                            </TableCell>
                            <TableCell
                                sx={{
                                    width: "50%",
                                    fontSize: "0.875rem",
                                    textAlign: "right",
                                    color: "#1F2937",
                                    fontWeight: 500,
                                }}
                            >
                                {row.value}
                            </TableCell>
                        </TableRow>
                    ))}
                </TableBody>
            </Table>
        </Box>
    )
}

export default InfoTable
