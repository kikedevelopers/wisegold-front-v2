import {
    Dialog,
    DialogTitle,
    DialogContent,
    DialogActions,
    Button,
    Table,
    TableBody,
    TableCell,
    TableRow,
    Box,
    Typography,
} from "@mui/material"
import type { TransformedAccountItem } from "@/api/services/account/schemas/accountStatusSchema"

interface PendingAccountModalProps {
    open: boolean
    pendingAccount: TransformedAccountItem | null
    onContinue: () => void
    onClose: () => void
}

const PendingAccountModal = ({ open, pendingAccount, onContinue, onClose }: PendingAccountModalProps) => {
    if (!pendingAccount) return null

    const getStageDescription = (stages: number[]) => {
        if (stages.length === 0) return "Pending acknowledgement signature"
        if (stages.length === 1 && stages[0] === 1) return "Pending customer account application"
        if (stages.length === 2 && stages.includes(1) && stages.includes(2)) return "Awaiting admin approval"
        return "In progress"
    }

    return (
        <Dialog
            open={open}
            onClose={onClose}
            maxWidth="sm"
            fullWidth
            PaperProps={{
                sx: {
                    borderRadius: 3,
                    padding: 2,
                },
            }}
        >
            <DialogTitle
                sx={{
                    fontSize: "1.25rem",
                    fontWeight: 600,
                    color: "#1a1a1a",
                    textAlign: "center",
                    pb: 1,
                }}
            >
                Pending Account Application
            </DialogTitle>

            <DialogContent>
                <Typography
                    variant="body2"
                    sx={{
                        color: "#6B7280",
                        textAlign: "center",
                        mb: 3,
                    }}
                >
                    You have a pending account application. Please continue the process to complete your application.
                </Typography>

                <Box>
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
                            <TableRow>
                                <TableCell
                                    sx={{
                                        width: "50%",
                                        fontSize: "0.875rem",
                                        color: "#6B7280",
                                    }}
                                >
                                    Account Type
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
                                    {pendingAccount.formattedType}
                                </TableCell>
                            </TableRow>
                            <TableRow>
                                <TableCell
                                    sx={{
                                        fontSize: "0.875rem",
                                        color: "#6B7280",
                                    }}
                                >
                                    Account Number
                                </TableCell>
                                <TableCell
                                    sx={{
                                        fontSize: "0.875rem",
                                        textAlign: "right",
                                        color: "#1F2937",
                                        fontWeight: 500,
                                    }}
                                >
                                    {pendingAccount.number}
                                </TableCell>
                            </TableRow>
                            <TableRow>
                                <TableCell
                                    sx={{
                                        fontSize: "0.875rem",
                                        color: "#6B7280",
                                    }}
                                >
                                    Status
                                </TableCell>
                                <TableCell
                                    sx={{
                                        fontSize: "0.875rem",
                                        textAlign: "right",
                                        color: "#1F2937",
                                        fontWeight: 500,
                                    }}
                                >
                                    {getStageDescription(pendingAccount.stages)}
                                </TableCell>
                            </TableRow>
                        </TableBody>
                    </Table>
                </Box>
            </DialogContent>

            <DialogActions
                sx={{
                    justifyContent: "center",
                    gap: 2,
                    pt: 2,
                    pb: 1,
                }}
            >
                <Button
                    onClick={onClose}
                    variant="outlined"
                    sx={{
                        borderRadius: 2,
                        textTransform: "none",
                        px: 3,
                        borderColor: "#E5E7EB",
                        color: "#6B7280",
                        "&:hover": {
                            borderColor: "#1a1a1a",
                            backgroundColor: "transparent",
                        },
                    }}
                >
                    Cancel
                </Button>
                <Button
                    onClick={onContinue}
                    variant="contained"
                    sx={{
                        borderRadius: 2,
                        textTransform: "none",
                        px: 3,
                        backgroundColor: "#1a1a1a",
                        "&:hover": {
                            backgroundColor: "#374151",
                        },
                    }}
                >
                    Continue Process
                </Button>
            </DialogActions>
        </Dialog>
    )
}

export default PendingAccountModal
