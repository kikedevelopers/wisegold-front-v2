import { useMemo } from "react"
import {
    Dialog,
    DialogTitle,
    DialogContent,
    IconButton,
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableRow,
    Tooltip,
    Typography,
    Box,
} from "@mui/material"
import { X, ArrowRight } from "lucide-react"
import type { TransformedAccountItem } from "@/api/services/customer/schemas/accountStatusSchema"

interface PendingAccountModalProps {
    open: boolean
    pendingAccount: TransformedAccountItem | null
    onContinue: () => void
    onClose: () => void
}

const PendingAccountModal = ({ open, pendingAccount, onContinue, onClose }: PendingAccountModalProps) => {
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
        if (!pendingAccount) return { label: "PENDING", color: "#F59E0B" }

        const hasStage = pendingAccount.stages.includes(stageNumber)

        if (hasStage) {
            return { label: "COMPLETED", color: "#10B981" }
        }

        return { label: "PENDING", color: "#F59E0B" }
    }

    if (!pendingAccount) return null

    return (
        <Dialog
            open={open}
            onClose={onClose}
            maxWidth="md"
            fullWidth
            PaperProps={{
                sx: {
                    borderRadius: 2,
                    overflow: "hidden",
                },
            }}
        >
            <DialogTitle
                sx={{
                    display: "flex",
                    alignItems: "flex-start",
                    justifyContent: "space-between",
                    px: 3,
                    pt: 3,
                    pb: 1,
                    borderBottom: "1px solid #E5E7EB",
                }}
            >
                <Box>
                    <Typography
                        sx={{
                            fontSize: "1.125rem",
                            fontWeight: 600,
                            color: "#1F2937",
                            mb: 0.5,
                        }}
                    >
                        Status Account
                    </Typography>
                    <Typography
                        sx={{
                            fontSize: "0.75rem",
                            color: "#6B7280",
                            lineHeight: 1.4,
                        }}
                    >
                        Here you will find the accounts you have created and their status.
                        <br />
                        To create new accounts, you must have completed the previous account
                    </Typography>
                </Box>
                <IconButton
                    onClick={onClose}
                    sx={{
                        color: "#9CA3AF",
                        p: 0.5,
                        "&:hover": {
                            color: "#6B7280",
                        },
                    }}
                >
                    <X size={20} />
                </IconButton>
            </DialogTitle>

            <DialogContent sx={{ px: 3, py: 2 }}>
                <Table
                    size="small"
                    sx={{
                        width: "100%",
                        "& .MuiTableCell-root": {
                            border: "none",
                            py: 1.5,
                            px: 2,
                        },
                        "& .MuiTableHead-root .MuiTableCell-root": {
                            fontSize: "0.625rem",
                            fontWeight: 500,
                            color: "#9CA3AF",
                            textTransform: "none",
                            letterSpacing: "0.025em",
                        },
                        "& .MuiTableBody-root .MuiTableCell-root": {
                            fontSize: "0.8125rem",
                            color: "#1F2937",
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
                            <TableCell align="center"></TableCell>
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
                                        fontSize: "0.75rem",
                                        fontWeight: 600,
                                        color: getStageStatus(1).color,
                                    }}
                                >
                                    {getStageStatus(1).label}
                                </Typography>
                            </TableCell>
                            <TableCell align="center">
                                <Typography
                                    sx={{
                                        fontSize: "0.75rem",
                                        fontWeight: 600,
                                        color: getStageStatus(2).color,
                                    }}
                                >
                                    {getStageStatus(2).label}
                                </Typography>
                            </TableCell>
                            <TableCell align="center">
                                <Typography
                                    sx={{
                                        fontSize: "0.75rem",
                                        fontWeight: 600,
                                        color: getStageStatus(3).color,
                                    }}
                                >
                                    {getStageStatus(3).label}
                                </Typography>
                            </TableCell>
                            <TableCell align="center">
                                <Tooltip
                                    title={processStatus.tooltipMessage || "Continue Process"}
                                    arrow
                                >
                                    <span>
                                        <IconButton
                                            onClick={onContinue}
                                            disabled={!processStatus.canContinue}
                                            sx={{
                                                color: processStatus.canContinue ? "#1a1a1a" : "#9CA3AF",
                                                p: 0.5,
                                                "&:hover": {
                                                    backgroundColor: processStatus.canContinue
                                                        ? "rgba(26, 26, 26, 0.04)"
                                                        : "transparent",
                                                },
                                            }}
                                        >
                                            <ArrowRight size={20} />
                                        </IconButton>
                                    </span>
                                </Tooltip>
                            </TableCell>
                        </TableRow>
                    </TableBody>
                </Table>
            </DialogContent>
        </Dialog>
    )
}

export default PendingAccountModal
