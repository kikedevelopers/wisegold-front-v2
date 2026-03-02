import { Box, Button, DialogContent, Divider, IconButton, Stack, styled, Typography, Skeleton } from "@mui/material"
import { X, Download, Eye, CheckCircle2, XCircle, ArrowDownToLine } from "lucide-react"
import dayjs from "dayjs"
import { StyledDialog, StyledDialogTitle } from "./DialogWrapper"
import { useAccountStatus, useApertureFileMutation } from "../../hooks/useAccountStatus"
import { useDownloadBase64File } from "@/hooks/useDownloadBase64File"

interface ReviewAccountModalProps {
    open: boolean
    onClose: () => void
    accountId: string | null
}

const DownloadButton = styled(Button)(({ theme }) => ({
    borderRadius: theme.spacing(1),
    textTransform: "none",
    fontWeight: 500,
    fontSize: "0.775rem",
    color: theme.palette.text.primary,
    border: `1px solid ${theme.palette.grey[600]}`,
    flex: 1,
    "&:hover": {
        backgroundColor: "#f0ebf7",
        borderColor: theme.palette.grey[400],
    },
}))

const StatusLabel = styled(Typography)(({ theme }) => ({
    fontSize: "0.75rem",
    color: theme.palette.text.secondary,
    fontWeight: 400,
}))

const StatusValue = styled(Box)(({ theme }) => ({
    fontSize: "0.875rem",
    fontWeight: 500,
    display: "flex",
    alignItems: "center",
    gap: theme.spacing(0.5),
}))

const ActionButton = styled(Button)(({ theme }) => ({
    border: "none",
    textTransform: "none",
    fontWeight: 500,
    fontSize: "0.875rem",
    padding: theme.spacing(1, 2),
    gap: theme.spacing(0.75),
}))

const HeaderCard = styled(Box)(({ theme }) => ({
    display: "flex",
    backgroundColor: "#f8f6fc",
    borderRadius: theme.spacing(2),
    border: `1px solid ${theme.palette.divider}`,
    padding: theme.spacing(2.5, 3),
    marginBottom: theme.spacing(2.5),
}))

const HeaderColumn = styled(Box)({
    flex: 1,
    display: "flex",
    flexDirection: "column",
    gap: "4px",
})

const HeaderLabel = styled(Typography)(({ theme }) => ({
    fontSize: "0.75rem",
    color: theme.palette.text.secondary,
    textTransform: "none",
    fontWeight: 400,
}))

const HeaderValue = styled(Typography)(({ theme }) => ({
    fontSize: "0.9375rem",
    fontWeight: 600,
    color: theme.palette.text.primary,
}))

const InfoSection = styled(Box)(({ theme }) => ({
    border: `1px solid ${theme.palette.divider}`,
    borderRadius: theme.spacing(2),
    overflow: "hidden",
    marginBottom: theme.spacing(3),
}))

const InfoRow = styled(Box)(({ theme }) => ({
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: theme.spacing(1.75, 3),
    borderBottom: `1px solid ${theme.palette.divider}`,
    "&:last-child": {
        borderBottom: "none",
    },
}))

const InfoLabel = styled(Typography)(({ theme }) => ({
    fontSize: "0.875rem",
    color: theme.palette.text.secondary,
    fontWeight: 400,
}))

const InfoValue = styled(Typography)(({ theme }) => ({
    fontSize: "0.875rem",
    fontWeight: 500,
    color: theme.palette.text.primary,
}))

const ActionsContainer = styled(Box)(({ theme }) => ({
    display: "flex",
    gap: theme.spacing(1.5),
    paddingTop: theme.spacing(1),
}))

const ApproveButton = styled(Button)(({ theme }) => ({
    flex: 1,
    borderRadius: theme.spacing(1.5),
    textTransform: "none",
    fontWeight: 500,
    fontSize: "0.875rem",
    padding: theme.spacing(1.25, 2),
    backgroundColor: "#f0fdf4",
    color: "#16a34a",
    border: "1px solid #86efac",
    gap: theme.spacing(0.75),
    "&:hover": {
        backgroundColor: "#dcfce7",
        borderColor: "#4ade80",
    },
}))

const DeclineButton = styled(Button)(({ theme }) => ({
    flex: 1,
    borderRadius: theme.spacing(1.5),
    textTransform: "none",
    fontWeight: 500,
    fontSize: "0.875rem",
    padding: theme.spacing(1.25, 2),
    backgroundColor: "#fff7ed",
    color: "#ea580c",
    border: "1px solid #fdba74",
    gap: theme.spacing(0.75),
    "&:hover": {
        backgroundColor: "#ffedd5",
        borderColor: "#fb923c",
    },
}))

const RejectButton = styled(Button)(({ theme }) => ({
    flex: 1,
    borderRadius: theme.spacing(1.5),
    textTransform: "none",
    fontWeight: 500,
    fontSize: "0.875rem",
    padding: theme.spacing(1.25, 2),
    backgroundColor: "#fef2f2",
    color: "#dc2626",
    border: "1px solid #fca5a5",
    gap: theme.spacing(0.75),
    "&:hover": {
        backgroundColor: "#fee2e2",
        borderColor: "#f87171",
    },
}))

export const ReviewAccountModal = ({ open, onClose, accountId }: ReviewAccountModalProps) => {
    const { data: accountData, isLoading, error } = useAccountStatus(accountId)
    const apertureFileMutation = useApertureFileMutation()
    const { downloadFile } = useDownloadBase64File()
    console.log(accountData)
    const handleDownloadAcknowledgment = async () => {
        if (!accountData?.documents.acknowledgment || !accountId) return

        try {
            const base64 = await apertureFileMutation.mutateAsync({
                account_id: accountId,
                url: `accounts/${accountId}/aperture/${accountData.documents.acknowledgment.fileName}.${accountData.documents.acknowledgment.extension}`,
            })

            downloadFile(base64, {
                mimeType: "application/pdf",
                fileName: `Acknowledgment_${accountData.accountNumber}.pdf`,
            })
        } catch (error) {
            console.error("Error downloading acknowledgment:", error)
        }
    }

    const handleDownloadCustomerApplication = async () => {
        if (!accountData?.documents.customerApplication || !accountId) return

        try {
            const base64 = await apertureFileMutation.mutateAsync({
                account_id: accountId,
                url: `accounts/${accountId}/aperture/${accountData.documents.customerApplication.fileName}.${accountData.documents.customerApplication.extension}`,
            })

            downloadFile(base64, {
                mimeType: "application/pdf",
                fileName: `CustomerAccountApplication_${accountData.accountNumber}.pdf`,
            })
        } catch (error) {
            console.error("Error downloading customer application:", error)
        }
    }

    const formatAccountType = (type: string) => {
        return type.charAt(0).toUpperCase() + type.slice(1).replace("_", " ")
    }

    return (
        <StyledDialog open={open} onClose={onClose} maxWidth="lg" fullWidth>
            <StyledDialogTitle>
                Account Applications Request
                <IconButton onClick={onClose} aria-label="close" size="small">
                    <X size={20} />
                </IconButton>
            </StyledDialogTitle>
            <DialogContent sx={{ padding: "16px 24px 28px" }}>
                {isLoading ? (
                    <Stack spacing={2}>
                        <Skeleton variant="rectangular" height={60} sx={{ borderRadius: 2 }} />
                        <Skeleton variant="rectangular" height={80} sx={{ borderRadius: 2 }} />
                        <Skeleton variant="rectangular" height={200} sx={{ borderRadius: 2 }} />
                    </Stack>
                ) : error ? (
                    <Box textAlign="center" py={4}>
                        <Typography color="error">Error loading account details</Typography>
                    </Box>
                ) : accountData ? (
                    <>
                        {/* Download Buttons Row */}
                        <Stack direction="row" spacing={2} mb={3}>
                            <DownloadButton variant="outlined" endIcon={<ArrowDownToLine size={18} />} disabled>
                                <span>Customer Account Profile</span>
                            </DownloadButton>
                            <DownloadButton
                                variant="outlined"
                                endIcon={<ArrowDownToLine size={18} />}
                                onClick={handleDownloadAcknowledgment}
                                disabled={!accountData.documents.acknowledgment || apertureFileMutation.isPending}
                            >
                                <span>Acknowledgment</span>
                            </DownloadButton>
                            <DownloadButton
                                variant="outlined"
                                endIcon={<ArrowDownToLine size={18} />}
                                onClick={handleDownloadCustomerApplication}
                                disabled={!accountData.documents.customerApplication || apertureFileMutation.isPending}
                            >
                                <span>Customer Account Application</span>
                            </DownloadButton>
                        </Stack>

                        <Divider sx={{ mb: 2.5 }} />

                        {/* Status and Actions Row */}
                        <Box display="flex" justifyContent="space-between" alignItems="center" mb={3}>
                            <Stack direction="row" spacing={4}>
                                <Box>
                                    <StatusLabel>Signed Acknowledgment</StatusLabel>
                                    <StatusValue
                                        sx={{
                                            color:
                                                accountData.signedAcknowledgment === "OK"
                                                    ? "#16a34a"
                                                    : "#ea580c",
                                        }}
                                    >
                                        {accountData.signedAcknowledgment}
                                    </StatusValue>
                                </Box>
                                <Box>
                                    <StatusLabel>Signed Customer Account Applications</StatusLabel>
                                    <StatusValue
                                        sx={{
                                            color:
                                                accountData.signedCustomerApplication === "OK"
                                                    ? "#16a34a"
                                                    : "#ea580c",
                                        }}
                                    >
                                        {accountData.signedCustomerApplication}
                                    </StatusValue>
                                </Box>
                            </Stack>
                            <Stack direction="row" spacing={1.5}>
                                <ActionButton variant="outlined" endIcon={<Download size={18} />}>
                                    Download IDs
                                </ActionButton>
                                <ActionButton variant="outlined" endIcon={<Eye size={18} />}>
                                    Review
                                </ActionButton>
                            </Stack>
                        </Box>

                        {/* Header Card with Account Info */}
                        <HeaderCard>
                            <HeaderColumn>
                                <HeaderLabel>Account Owner</HeaderLabel>
                                <HeaderValue>{accountData.owner.fullName}</HeaderValue>
                            </HeaderColumn>
                            <HeaderColumn>
                                <HeaderLabel>Type of Account</HeaderLabel>
                                <HeaderValue>{formatAccountType(accountData.accountType)}</HeaderValue>
                            </HeaderColumn>
                            <HeaderColumn>
                                <HeaderLabel>Account Number</HeaderLabel>
                                <HeaderValue>{accountData.accountNumber}</HeaderValue>
                            </HeaderColumn>
                        </HeaderCard>

                        {/* Info Section */}
                        <InfoSection>
                            <InfoRow>
                                <InfoLabel>Date of Birth</InfoLabel>
                                <InfoValue>{dayjs(accountData.owner.dateOfBirth).format("YYYY-MM-DD")}</InfoValue>
                            </InfoRow>
                            <InfoRow>
                                <InfoLabel>Email</InfoLabel>
                                <InfoValue>{accountData.owner.email}</InfoValue>
                            </InfoRow>
                            <InfoRow>
                                <InfoLabel>Document Type</InfoLabel>
                                <InfoValue>—</InfoValue>
                            </InfoRow>
                            <InfoRow>
                                <InfoLabel>Secondary ID Number</InfoLabel>
                                <InfoValue>—</InfoValue>
                            </InfoRow>
                            <InfoRow>
                                <InfoLabel>Secondary ID Expiration</InfoLabel>
                                <InfoValue>—</InfoValue>
                            </InfoRow>
                            <InfoRow>
                                <InfoLabel>Date of application</InfoLabel>
                                <InfoValue>{dayjs(accountData.createdAt).format("YYYY-MM-DD")}</InfoValue>
                            </InfoRow>
                        </InfoSection>

                        {/* Action Buttons */}
                        <ActionsContainer>
                            <ApproveButton variant="outlined" startIcon={<CheckCircle2 size={18} />}>
                                Approve Documents
                            </ApproveButton>
                            <DeclineButton variant="outlined" startIcon={<XCircle size={18} />}>
                                Decline Documents
                            </DeclineButton>
                            <RejectButton variant="outlined" startIcon={<XCircle size={18} />}>
                                Reject Documents
                            </RejectButton>
                        </ActionsContainer>
                    </>
                ) : null}
            </DialogContent>
        </StyledDialog>
    )
}

export default ReviewAccountModal
