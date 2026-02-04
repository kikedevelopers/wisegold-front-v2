import { Table, TableBody, TableCell, TableRow, Typography, Box } from "@mui/material"

interface InfoTableRow {
    label: string
    value: React.ReactNode
}

interface InfoTableProps {
    title?: string
    rows: InfoTableRow[]
    hideBorders?: boolean
}

const InfoTable = ({ title, rows, hideBorders = false }: InfoTableProps) => {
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
                    borderRadius: 4,
                    overflow: "hidden",
                    "& .MuiTableCell-root": {
                        border: hideBorders ? "none" : 1,
                        borderColor: hideBorders ? "transparent" : "divider",
                        py: 1,
                        px: 1.5,
                    },
                    "& .MuiTableRow-root:first-of-type .MuiTableCell-root:first-of-type": {
                        borderTopLeftRadius: 16,
                    },
                    "& .MuiTableRow-root:first-of-type .MuiTableCell-root:last-of-type": {
                        borderTopRightRadius: 16,
                    },
                    "& .MuiTableRow-root:last-of-type .MuiTableCell-root:first-of-type": {
                        borderBottomLeftRadius: 16,
                    },
                    "& .MuiTableRow-root:last-of-type .MuiTableCell-root:last-of-type": {
                        borderBottomRightRadius: 16,
                    },
                }}
            >
                <TableBody>
                    {rows.map((row, index) => (
                        <TableRow key={index}>
                            <TableCell
                                sx={{
                                    fontWeight: "bold",
                                    width: "40%",
                                    fontSize: "0.8rem",
                                    textAlign: "left",
                                }}
                            >
                                {row.label}
                            </TableCell>
                            <TableCell sx={{ fontSize: "0.8rem", textAlign: "right" }}>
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
