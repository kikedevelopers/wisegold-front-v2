import { useMemo, useState } from "react"
import {
    Dialog,
    DialogTitle,
    DialogContent,
    DialogActions,
    IconButton,
    Button,
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableRow,
    Tooltip,
    Typography,
    Box,
} from "@mui/material"
import { X, ArrowRight, AlertTriangle } from "lucide-react"
import { userLogout } from "@util/userLogout"
import type { TransformedAccountItem } from "@/api/services/customer/schemas/accountStatusSchema"

interface PendingAccountModalProps {
    open: boolean
    pendingAccount: TransformedAccountItem | null
    onContinue: () => void
    onClose: () => void
    hasActiveAccounts?: boolean
}

const PendingAccountModal = ({ open, pendingAccount, onContinue, onClose, hasActiveAccounts = false }: PendingAccountModalProps) => {
    const [showLogoutConfirm, setShowLogoutConfirm] = useState(false)

    const handleAttemptClose = () => {
        if (!hasActiveAccounts) {
            setShowLogoutConfirm(true)
        } else {
            onClose()
        }
    }

    const handleConfirmLogout = () => {
        userLogout()
    }

    const handleCancelLogout = () => {
        setShowLogoutConfirm(false)
    }

    const processStatus = useMemo(() => {
        if (!pendingAccount) {
            return {
                canContinue: false,
                tooltipMessage: "",
            }
        }

        const stages = pendingAccount.stages

        if (stages.length === 0) {
            return {
                canContinue: true,
                tooltipMessage: "",
            }
        }

        if (stages.length === 1 && stages.includes(1)) {
            return {
                canContinue: true,
                tooltipMessage: "",
            }
        }

        if (stages.length === 2 && stages.includes(1) && stages.includes(2)) {
            return {
                canContinue: false,
                tooltipMessage: "Your application is complete and awaiting admin approval. Please wait for confirmation.",
            }
        }

        return {
            canContinue: false,
            tooltipMessage: "Please wait while your application is being processed.",
        }
    }, [pendingAccount])

    const getStageStatus = (stageNumber: number) => {
        if (!pendingAccount) return { label: "PENDING", color: "#F5A623" }

        const hasStage = pendingAccount.stages.includes(stageNumber)

        if (hasStage) {
            return { label: "COMPLETED", color: "#00C4B4" }
        }

        return { label: "PENDING", color: "#F5A623" }
    }

    if (!pendingAccount) return null

    return (
        <>
            <Dialog
                open={open}
                onClose={handleAttemptClose}
                maxWidth="lg"
                fullWidth
                PaperProps={{
                    sx: {
                        borderRadius: 3,
                        overflow: "hidden",
                        boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.15)",
                        width: "100%",
                        margin: { xs: 2, sm: 4 },
                    },
                }}
            >
                <DialogTitle
                    sx={{
                        display: "flex",
                        alignItems: "flex-start",
                        justifyContent: "space-between",
                        px: 4,
                        pt: 3,
                        pb: 2,
                        borderBottom: "1px solid #F0F0F0",
                    }}
                >
                    <Box>
                        <Typography
                            sx={{
                                fontSize: "1.25rem",
                                fontWeight: 700,
                                color: "#1A1A1A",
                                mb: 1,
                                letterSpacing: "-0.01em",
                            }}
                        >
                            Status Account
                        </Typography>
                        <Typography
                            sx={{
                                fontSize: "0.8125rem",
                                color: "#6B7280",
                                lineHeight: 1.5,
                                maxWidth: "450px",
                            }}
                        >
                            Here you will find the accounts you have created and their status. <br />
                            To create new accounts, you must have completed the previous account
                        </Typography>
                    </Box>
                    <IconButton
                        onClick={handleAttemptClose}
                        sx={{
                            color: "#9CA3AF",
                            p: 0.5,
                            mt: -0.5,
                            mr: -0.5,
                            "&:hover": {
                                color: "#6B7280",
                                backgroundColor: "transparent",
                            },
                        }}
                    >
                        <X size={20} strokeWidth={1.5} />
                    </IconButton>
                </DialogTitle>

                <DialogContent sx={{ px: 4, py: 3 }}>
                    <Table
                        size="small"
                        sx={{
                            width: "100%",
                            borderCollapse: "separate",
                            borderSpacing: "0 4px",
                            "& .MuiTableCell-root": {
                                border: "none",
                                py: 2,
                                px: 2,
                            },
                            "& .MuiTableHead-root .MuiTableCell-root": {
                                fontSize: "0.6875rem",
                                fontWeight: 500,
                                color: "#9CA3AF",
                                textTransform: "none",
                                letterSpacing: "0.02em",
                                pb: 1,
                            },
                            "& .MuiTableBody-root .MuiTableRow-root": {
                                backgroundColor: "#FAFAFA",
                            },
                            "& .MuiTableBody-root .MuiTableCell-root": {
                                fontSize: "0.875rem",
                                color: "#374151",
                                fontWeight: 500,
                                borderTop: "1px solid #F3F4F6",
                                borderBottom: "1px solid #F3F4F6",
                                "&:first-of-type": {
                                    borderLeft: "1px solid #F3F4F6",
                                    borderTopLeftRadius: "8px",
                                    borderBottomLeftRadius: "8px",
                                },
                                "&:last-of-type": {
                                    borderRight: "1px solid #F3F4F6",
                                    borderTopRightRadius: "8px",
                                    borderBottomRightRadius: "8px",
                                },
                            },
                        }}
                    >
                        <TableHead>
                            <TableRow>
                                <TableCell>User Type</TableCell>
                                <TableCell>Account Type</TableCell>
                                <TableCell>Account Number</TableCell>
                                <TableCell align="center">Acknowledgement</TableCell>
                                <TableCell align="center">Customer Account Application</TableCell>
                                <TableCell align="center">Account Approval</TableCell>
                                <TableCell align="center" sx={{ width: "60px" }}></TableCell>
                            </TableRow>
                        </TableHead>
                        <TableBody>
                            <TableRow>
                                <TableCell>Primary Owner</TableCell>
                                <TableCell>{pendingAccount.formattedType}</TableCell>
                                <TableCell>{pendingAccount.number}</TableCell>
                                <TableCell align="center">
                                    <Typography
                                        sx={{
                                            fontSize: "0.8125rem",
                                            fontWeight: 600,
                                            color: getStageStatus(1).color,
                                            letterSpacing: "0.02em",
                                        }}
                                    >
                                        {getStageStatus(1).label}
                                    </Typography>
                                </TableCell>
                                <TableCell align="center">
                                    <Typography
                                        sx={{
                                            fontSize: "0.8125rem",
                                            fontWeight: 600,
                                            color: getStageStatus(2).color,
                                            letterSpacing: "0.02em",
                                        }}
                                    >
                                        {getStageStatus(2).label}
                                    </Typography>
                                </TableCell>
                                <TableCell align="center">
                                    <Typography
                                        sx={{
                                            fontSize: "0.8125rem",
                                            fontWeight: 600,
                                            color: getStageStatus(3).color,
                                            letterSpacing: "0.02em",
                                        }}
                                    >
                                        {getStageStatus(3).label}
                                    </Typography>
                                </TableCell>
                                <TableCell align="center">
                                    <Tooltip
                                        title={processStatus.tooltipMessage || "Continue Process"}
                                        arrow
                                        placement="top"
                                    >
                                        <span>
                                            <IconButton
                                                onClick={onContinue}
                                                disabled={!processStatus.canContinue}
                                                sx={{
                                                    color: processStatus.canContinue ? "#1a1a1a" : "#D1D5DB",
                                                    p: 0.5,
                                                    transition: "all 0.2s ease",
                                                    "&:hover": {
                                                        backgroundColor: processStatus.canContinue
                                                            ? "rgba(0, 0, 0, 0.04)"
                                                            : "transparent",
                                                        transform: processStatus.canContinue ? "translateX(2px)" : "none",
                                                    },
                                                }}
                                            >
                                                <ArrowRight size={22} strokeWidth={2} />
                                            </IconButton>
                                        </span>
                                    </Tooltip>
                                </TableCell>
                            </TableRow>
                        </TableBody>
                    </Table>
                </DialogContent>
            </Dialog>

            <Dialog
                open={showLogoutConfirm}
                onClose={handleCancelLogout}
                maxWidth="xs"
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
                        display: "flex",
                        alignItems: "center",
                        gap: 1.5,
                        fontSize: "1.125rem",
                        fontWeight: 600,
                        color: "#1F2937",
                        pb: 1,
                    }}
                >
                    <AlertTriangle size={24} color="#F59E0B" />
                    Close Session
                </DialogTitle>
                <DialogContent>
                    <Typography
                        variant="body2"
                        sx={{
                            color: "#6B7280",
                            lineHeight: 1.6,
                        }}
                    >
                        To close this window, you must complete your account creation process or log out of your session. If you log out, you will need to sign in again later.
                    </Typography>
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
                        onClick={handleCancelLogout}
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
                        onClick={handleConfirmLogout}
                        variant="contained"
                        sx={{
                            borderRadius: 2,
                            textTransform: "none",
                            px: 3,
                            backgroundColor: "#DC2626",
                            "&:hover": {
                                backgroundColor: "#B91C1C",
                            },
                        }}
                    >
                        Log Out
                    </Button>
                </DialogActions>
            </Dialog>
        </>
    )
}

export default PendingAccountModal
