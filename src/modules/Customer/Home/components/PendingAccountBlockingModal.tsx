import { useState } from "react"
import {
    Box,
    Button,
    Dialog,
    DialogActions,
    DialogContent,
    DialogTitle,
    Table,
    TableBody,
    TableCell,
    TableRow,
    Typography,
} from "@mui/material"
import { AlertCircle, LogOut } from "lucide-react"
import { userLogout } from "@util/userLogout"
import type { TransformedAccountItem } from "@/api/services/customer/schemas/accountStatusSchema"

interface PendingAccountBlockingModalProps {
    pendingAccount: TransformedAccountItem
}

const PendingAccountBlockingModal = ({ pendingAccount }: PendingAccountBlockingModalProps) => {
    const [showLogoutConfirm, setShowLogoutConfirm] = useState(false)

    const getStatusMessage = () => {
        if (pendingAccount.stages.length === 0) {
            return "Pending acknowledgement signature"
        }
        if (pendingAccount.stages.length === 1 && pendingAccount.stages.includes(1)) {
            return "Pending customer account application"
        }
        if (pendingAccount.stages.length === 2 && pendingAccount.stages.includes(1) && pendingAccount.stages.includes(2)) {
            return "Awaiting admin approval"
        }
        return "In progress"
    }

    const handleAttemptClose = () => {
        setShowLogoutConfirm(true)
    }

    const handleConfirmLogout = () => {
        userLogout()
    }

    const handleCancelLogout = () => {
        setShowLogoutConfirm(false)
    }

    if (showLogoutConfirm) {
        return (
            <Dialog
                open={true}
                maxWidth="xs"
                fullWidth
                disableEscapeKeyDown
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
                    Close Session?
                </DialogTitle>
                <DialogContent>
                    <Box sx={{ textAlign: "center", py: 2 }}>
                        <LogOut size={48} color="#EF4444" style={{ margin: "0 auto 16px" }} />
                        <Typography variant="body1" sx={{ color: "#6B7280", mb: 2 }}>
                            You have a pending account application. If you log out now, you'll need to log back in to
                            complete the process.
                        </Typography>
                        <Typography variant="body2" sx={{ color: "#9CA3AF" }}>
                            Are you sure you want to close your session?
                        </Typography>
                    </Box>
                </DialogContent>
                <DialogActions sx={{ justifyContent: "center", gap: 2, pt: 2, pb: 1 }}>
                    <Button
                        onClick={handleCancelLogout}
                        variant="outlined"
                        sx={{
                            borderRadius: 2,
                            textTransform: "none",
                            px: 3,
                            borderColor: "#E5E7EB",
                            color: "#6B7280",
                        }}
                    >
                        Cancel
                    </Button>
                    <Button
                        onClick={handleConfirmLogout}
                        variant="contained"
                        sx={{
                            borderRadius: 2,
                            textTransform: "none",
                            px: 3,
                            backgroundColor: "#EF4444",
                            "&:hover": {
                                backgroundColor: "#DC2626",
                            },
                        }}
                    >
                        Yes, Log Out
                    </Button>
                </DialogActions>
            </Dialog>
        )
    }

    return (
        <Dialog
            open={true}
            maxWidth="sm"
            fullWidth
            disableEscapeKeyDown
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
                <Box sx={{ textAlign: "center", mb: 3 }}>
                    <AlertCircle size={48} color="#F59E0B" style={{ margin: "0 auto 16px" }} />
                    <Typography variant="body2" sx={{ color: "#6B7280" }}>
                        You have a pending account application. Please wait for approval or continue completing the
                        required steps.
                    </Typography>
                </Box>
                <Box>
                    <Table
                        size="small"
                        sx={{
                            backgroundColor: "#F5F5F8",
                            borderRadius: 2,
                            overflow: "hidden",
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
                                        borderBottom: "none",
                                    }}
                                >
                                    Status
                                </TableCell>
                                <TableCell
                                    sx={{
                                        fontSize: "0.875rem",
                                        textAlign: "right",
                                        color: "#F59E0B",
                                        fontWeight: 500,
                                        borderBottom: "none",
                                    }}
                                >
                                    {getStatusMessage()}
                                </TableCell>
                            </TableRow>
                        </TableBody>
                    </Table>
                </Box>
            </DialogContent>
            <DialogActions sx={{ justifyContent: "center", gap: 2, pt: 2, pb: 1 }}>
                <Button
                    onClick={handleAttemptClose}
                    variant="outlined"
                    sx={{
                        borderRadius: 2,
                        textTransform: "none",
                        px: 3,
                        borderColor: "#E5E7EB",
                        color: "#6B7280",
                    }}
                >
                    Close Session
                </Button>
            </DialogActions>
        </Dialog>
    )
}

export default PendingAccountBlockingModal
